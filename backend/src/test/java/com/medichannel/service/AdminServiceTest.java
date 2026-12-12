package com.medichannel.service;

import com.medichannel.dto.admin.CreateStaffAccountRequest;
import com.medichannel.dto.admin.StaffStatusRequest;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.Role;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.AuditLogRepository;
import com.medichannel.repository.DoctorRepository;
import com.medichannel.repository.UserAccountRepository;
import com.medichannel.security.HmacSha256Hasher;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AdminServiceTest {

    @Mock UserAccountRepository userAccountRepository;
    @Mock DoctorRepository doctorRepository;
    @Mock AuditLogRepository auditLogRepository;
    @Mock PasswordEncoder passwordEncoder;
    @Mock HmacSha256Hasher hmacSha256Hasher;
    @Mock AuditService auditService;

    AdminService adminService;

    @BeforeEach
    void setUp() {
        adminService = new AdminService(
                userAccountRepository,
                doctorRepository,
                auditLogRepository,
                passwordEncoder,
                hmacSha256Hasher,
                auditService
        );
    }

    @Test
    void createStaff_rejectsAdminRole() {
        UserAccount admin = adminUser();
        CreateStaffAccountRequest request = new CreateStaffAccountRequest(
                "Bad Admin",
                "bad@lankacare.lk",
                Role.ADMIN,
                "DemoPassword#2026"
        );
        assertThrows(ApiException.class, () -> adminService.createStaff(admin, request, "127.0.0.1"));
    }

    @Test
    void createStaff_rejectsCustomerRole() {
        UserAccount admin = adminUser();
        CreateStaffAccountRequest request = new CreateStaffAccountRequest(
                "Test User",
                "test@lankacare.lk",
                Role.CUSTOMER,
                "DemoPassword#2026"
        );
        assertThrows(ApiException.class, () -> adminService.createStaff(admin, request, "127.0.0.1"));
    }

    @Test
    void updateStatus_blocksSelfDeactivation() {
        UserAccount admin = adminUser();
        when(userAccountRepository.findById(admin.getId())).thenReturn(Optional.of(admin));

        StaffStatusRequest request = new StaffStatusRequest(false);
        assertThrows(ApiException.class, () ->
                adminService.updateStaffStatus(admin, admin.getId(), request, "127.0.0.1"));
    }

    @Test
    void createStaff_persistsDoctorWithForcedPasswordChange() {
        UserAccount admin = adminUser();
        when(hmacSha256Hasher.hashEmail(anyString())).thenReturn("hash");
        when(userAccountRepository.existsByEmailHmac("hash")).thenReturn(false);
        when(passwordEncoder.encode(anyString())).thenReturn("encoded");

        UserAccount saved = new UserAccount();
        UUID id = UUID.randomUUID();
        saved.setId(id);
        saved.setFullName("Dr. New");
        saved.setEmail("new@lankacare.lk");
        saved.setRole(Role.DOCTOR);
        saved.setActive(true);
        saved.setMustChangePassword(true);

        when(userAccountRepository.save(any(UserAccount.class))).thenAnswer(invocation -> {
            UserAccount user = invocation.getArgument(0);
            user.setId(id);
            return user;
        });
        when(doctorRepository.existsByUserId(id)).thenReturn(false);

        CreateStaffAccountRequest request = new CreateStaffAccountRequest(
                "Dr. New",
                "new@lankacare.lk",
                Role.DOCTOR,
                "DemoPassword#2026"
        );

        var response = adminService.createStaff(admin, request, "127.0.0.1");
        assertEquals(Role.DOCTOR, response.role());
        assertEquals(true, response.mustChangePassword());
        verify(auditService).record(any(), any(), anyString(), any(), anyString());
    }

    private static UserAccount adminUser() {
        UserAccount admin = new UserAccount();
        admin.setId(UUID.randomUUID());
        admin.setRole(Role.ADMIN);
        admin.setFullName("System Administrator");
        admin.setEmail("admin@lankacare.lk");
        admin.setActive(true);
        return admin;
    }
}