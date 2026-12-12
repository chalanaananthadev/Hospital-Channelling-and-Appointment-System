package com.medichannel.service;

import com.medichannel.dto.auth.AuthResponse;
import com.medichannel.dto.auth.ChangePasswordRequest;
import com.medichannel.dto.auth.LoginRequest;
import com.medichannel.dto.auth.RegisterPatientRequest;
import com.medichannel.enums.Gender;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.AuditAction;
import com.medichannel.enums.Role;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.PatientRepository;
import com.medichannel.repository.UserAccountRepository;
import com.medichannel.security.HmacSha256Hasher;
import com.medichannel.security.JwtService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.Instant;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserAccountRepository userAccountRepository;

    @Mock
    private PatientRepository patientRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private HmacSha256Hasher hmacSha256Hasher;

    @Mock
    private JwtService jwtService;

    @Mock
    private AuditService auditService;

    private AuthService authService;

    @BeforeEach
    void setUp() {
        authService = new AuthService(
                userAccountRepository,
                patientRepository,
                passwordEncoder,
                hmacSha256Hasher,
                jwtService,
                auditService,
                5,   // 5 max failed attempts
                15   // 15 minutes lockout
        );
    }

    @Test
    @DisplayName("Successful login resets failed attempts and issues JWT")
    void testSuccessfulLogin() {
        String email = "nimal@lankacare.lk";
        String rawPassword = "ValidPassword123#";
        String emailHmac = "mock-hmac-1234567890";
        UUID userId = UUID.randomUUID();

        UserAccount user = new UserAccount();
        user.setId(userId);
        user.setEmail(email);
        user.setEmailHmac(emailHmac);
        user.setPasswordHash("$2a$10$hashedPasswordHere");
        user.setRole(Role.CUSTOMER);
        user.setFullName("Nimal Silva");
        user.setActive(true);
        user.setFailedLoginAttempts(3);

        when(hmacSha256Hasher.hashEmail(email)).thenReturn(emailHmac);
        when(userAccountRepository.findByEmailHmac(emailHmac)).thenReturn(Optional.of(user));
        when(passwordEncoder.matches(rawPassword, user.getPasswordHash())).thenReturn(true);
        when(jwtService.issueToken(user)).thenReturn("mock.jwt.token");

        AuthResponse response = authService.login(new LoginRequest(email, rawPassword, "patient"), "127.0.0.1");

        assertNotNull(response);
        assertEquals("mock.jwt.token", response.accessToken());
        assertEquals(0, user.getFailedLoginAttempts());
        assertNotNull(user.getLastLoginAt());
        verify(userAccountRepository).save(user);
    }

    @Test
    @DisplayName("Failed login increments attempts and throws generic 401 error")
    void testFailedPasswordIncrementsAttempts() {
        String email = "nimal@lankacare.lk";
        String emailHmac = "mock-hmac-1234567890";

        UserAccount user = new UserAccount();
        user.setId(UUID.randomUUID());
        user.setEmail(email);
        user.setEmailHmac(emailHmac);
        user.setPasswordHash("$2a$10$hashedPasswordHere");
        user.setActive(true);
        user.setFailedLoginAttempts(1);

        when(hmacSha256Hasher.hashEmail(email)).thenReturn(emailHmac);
        when(userAccountRepository.findByEmailHmac(emailHmac)).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("WrongPassword#", user.getPasswordHash())).thenReturn(false);

        ApiException ex = assertThrows(ApiException.class, () ->
                authService.login(new LoginRequest(email, "WrongPassword#", "patient"), "127.0.0.1")
        );

        assertEquals(HttpStatus.UNAUTHORIZED, ex.getStatus());
        assertEquals("Invalid email or password", ex.getMessage());
        assertEquals(2, user.getFailedLoginAttempts());
        verify(userAccountRepository).save(user);
    }

    @Test
    @DisplayName("Account locks for 15 minutes on 5th failed attempt with generic error")
    void testFifthFailedLoginLocksAccount() {
        String email = "nimal@lankacare.lk";
        String emailHmac = "mock-hmac-1234567890";

        UserAccount user = new UserAccount();
        user.setId(UUID.randomUUID());
        user.setEmail(email);
        user.setEmailHmac(emailHmac);
        user.setPasswordHash("$2a$10$hashedPasswordHere");
        user.setActive(true);
        user.setFailedLoginAttempts(4); // 4th attempt previously

        when(hmacSha256Hasher.hashEmail(email)).thenReturn(emailHmac);
        when(userAccountRepository.findByEmailHmac(emailHmac)).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("WrongPassword#", user.getPasswordHash())).thenReturn(false);

        ApiException ex = assertThrows(ApiException.class, () ->
                authService.login(new LoginRequest(email, "WrongPassword#", "patient"), "127.0.0.1")
        );

        assertEquals(HttpStatus.UNAUTHORIZED, ex.getStatus());
        assertEquals("Invalid email or password", ex.getMessage());
        assertEquals(5, user.getFailedLoginAttempts());
        assertNotNull(user.getLockedUntil());
        assertTrue(user.getLockedUntil().isAfter(Instant.now()));
        verify(userAccountRepository).save(user);
    }

    @Test
    @DisplayName("Locked account cannot login and returns generic error")
    void testLockedAccountCannotLogin() {
        String email = "nimal@lankacare.lk";
        String emailHmac = "mock-hmac-1234567890";

        UserAccount user = new UserAccount();
        user.setId(UUID.randomUUID());
        user.setEmail(email);
        user.setEmailHmac(emailHmac);
        user.setActive(true);
        user.setLockedUntil(Instant.now().plusSeconds(600)); // locked for next 10 minutes

        when(hmacSha256Hasher.hashEmail(email)).thenReturn(emailHmac);
        when(userAccountRepository.findByEmailHmac(emailHmac)).thenReturn(Optional.of(user));

        ApiException ex = assertThrows(ApiException.class, () ->
                authService.login(new LoginRequest(email, "AnyPassword#", "patient"), "127.0.0.1")
        );

        assertEquals(HttpStatus.UNAUTHORIZED, ex.getStatus());
        assertEquals("Invalid email or password", ex.getMessage());
        verify(passwordEncoder, never()).matches(anyString(), anyString());
    }

    @Test
    @DisplayName("Non-existent email runs dummy bcrypt check and returns generic error")
    void testUnknownEmailRunsDummyBcrypt() {
        String email = "nonexistent@lankacare.lk";
        String emailHmac = "mock-hmac-unknown";

        when(hmacSha256Hasher.hashEmail(email)).thenReturn(emailHmac);
        when(userAccountRepository.findByEmailHmac(emailHmac)).thenReturn(Optional.empty());

        ApiException ex = assertThrows(ApiException.class, () ->
                authService.login(new LoginRequest(email, "SecretPassword#1", "patient"), "127.0.0.1")
        );

        assertEquals(HttpStatus.UNAUTHORIZED, ex.getStatus());
        assertEquals("Invalid email or password", ex.getMessage());
        verify(passwordEncoder).matches(eq("SecretPassword#1"), anyString());
    }

    @Test
    @DisplayName("Public registration always assigns CUSTOMER role")
    void testRegisterPatientAssignsCustomer() {
        when(hmacSha256Hasher.hashEmail(anyString())).thenReturn("email-hmac");
        when(hmacSha256Hasher.hashNic(anyString())).thenReturn("nic-hmac");
        when(userAccountRepository.existsByEmailHmac("email-hmac")).thenReturn(false);
        when(patientRepository.existsByNicHmac("nic-hmac")).thenReturn(false);
        when(passwordEncoder.encode(anyString())).thenReturn("encoded");

        when(userAccountRepository.save(any(UserAccount.class))).thenAnswer(invocation -> {
            UserAccount saved = invocation.getArgument(0);
            saved.setId(UUID.randomUUID());
            return saved;
        });

        RegisterPatientRequest request = new RegisterPatientRequest(
                "Amaya Silva",
                "patient@lankacare.lk",
                "901234567V",
                java.time.LocalDate.of(1995, 5, 20),
                Gender.FEMALE,
                "0712345678",
                "Colombo",
                "DemoPassword#2026"
        );

        AuthResponse response = authService.registerPatient(request, "127.0.0.1");
        assertEquals(Role.CUSTOMER, response.role());
        verify(userAccountRepository).save(org.mockito.ArgumentMatchers.argThat(
                user -> user.getRole() == Role.CUSTOMER
        ));
    }

    @Test
    @DisplayName("Staff portal rejects patient accounts after password verification")
    void testStaffPortalRejectsPatient() {
        String email = "nimal@lankacare.lk";
        String emailHmac = "mock-hmac-1234567890";
        UserAccount user = new UserAccount();
        user.setId(UUID.randomUUID());
        user.setEmail(email);
        user.setEmailHmac(emailHmac);
        user.setPasswordHash("$2a$10$hashedPasswordHere");
        user.setRole(Role.CUSTOMER);
        user.setActive(true);

        when(hmacSha256Hasher.hashEmail(email)).thenReturn(emailHmac);
        when(userAccountRepository.findByEmailHmac(emailHmac)).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("ValidPassword123#", user.getPasswordHash())).thenReturn(true);

        ApiException ex = assertThrows(ApiException.class, () ->
                authService.login(new LoginRequest(email, "ValidPassword123#", "staff"), "127.0.0.1"));

        assertEquals(HttpStatus.UNAUTHORIZED, ex.getStatus());
        verify(jwtService, never()).issueToken(any());
    }

    @Test
    @DisplayName("Patient portal rejects staff accounts after password verification")
    void testPatientPortalRejectsDoctor() {
        String email = "doctor@lankacare.lk";
        String emailHmac = "mock-hmac-doc";
        UserAccount user = new UserAccount();
        user.setId(UUID.randomUUID());
        user.setEmail(email);
        user.setEmailHmac(emailHmac);
        user.setPasswordHash("$2a$10$hashedPasswordHere");
        user.setRole(Role.DOCTOR);
        user.setActive(true);

        when(hmacSha256Hasher.hashEmail(email)).thenReturn(emailHmac);
        when(userAccountRepository.findByEmailHmac(emailHmac)).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("ValidPassword123#", user.getPasswordHash())).thenReturn(true);

        ApiException ex = assertThrows(ApiException.class, () ->
                authService.login(new LoginRequest(email, "ValidPassword123#", "patient"), "127.0.0.1"));

        assertEquals(HttpStatus.UNAUTHORIZED, ex.getStatus());
        verify(jwtService, never()).issueToken(any());
    }

    @Test
    @DisplayName("Login without portal is rejected after password verification")
    void testMissingPortalRejected() {
        String email = "nimal@lankacare.lk";
        String emailHmac = "mock-hmac-1234567890";
        UserAccount user = new UserAccount();
        user.setId(UUID.randomUUID());
        user.setEmail(email);
        user.setEmailHmac(emailHmac);
        user.setPasswordHash("$2a$10$hashedPasswordHere");
        user.setRole(Role.CUSTOMER);
        user.setActive(true);

        when(hmacSha256Hasher.hashEmail(email)).thenReturn(emailHmac);
        when(userAccountRepository.findByEmailHmac(emailHmac)).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("ValidPassword123#", user.getPasswordHash())).thenReturn(true);

        ApiException ex = assertThrows(ApiException.class, () ->
                authService.login(new LoginRequest(email, "ValidPassword123#", " "), "127.0.0.1"));

        assertEquals(HttpStatus.UNAUTHORIZED, ex.getStatus());
        verify(jwtService, never()).issueToken(any());
    }

    @Test
    @DisplayName("changePassword succeeds, updates hash, clears mustChangePassword flag, and logs audit")
    void testChangePasswordSuccess() {
        UUID userId = UUID.randomUUID();
        UserAccount user = new UserAccount();
        user.setId(userId);
        user.setPasswordHash("$2a$10$oldHashValue");
        user.setMustChangePassword(true);
        user.setFailedLoginAttempts(2);

        ChangePasswordRequest request = new ChangePasswordRequest("OldPassword#1", "NewPassword#2");

        when(userAccountRepository.findById(userId)).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("OldPassword#1", "$2a$10$oldHashValue")).thenReturn(true);
        when(passwordEncoder.encode("NewPassword#2")).thenReturn("$2a$10$newHashValue");

        authService.changePassword(user, request, "192.168.1.50");

        assertEquals("$2a$10$newHashValue", user.getPasswordHash());
        assertEquals(false, user.isMustChangePassword());
        assertEquals(0, user.getFailedLoginAttempts());
        verify(userAccountRepository).save(user);
        verify(auditService).record(user, AuditAction.PASSWORD_CHANGED, "USER", userId, "192.168.1.50");
    }

    @Test
    @DisplayName("changePassword fails when current password does not match")
    void testChangePasswordFailsWrongCurrentPassword() {
        UUID userId = UUID.randomUUID();
        UserAccount user = new UserAccount();
        user.setId(userId);
        user.setPasswordHash("$2a$10$oldHashValue");
        user.setMustChangePassword(true);

        ChangePasswordRequest request = new ChangePasswordRequest("WrongOldPassword#1", "NewPassword#2");

        when(userAccountRepository.findById(userId)).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("WrongOldPassword#1", "$2a$10$oldHashValue")).thenReturn(false);

        ApiException ex = assertThrows(ApiException.class, () ->
                authService.changePassword(user, request, "192.168.1.50")
        );

        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatus());
        assertEquals("Current password does not match", ex.getMessage());
        verify(passwordEncoder, never()).encode(anyString());
        verify(userAccountRepository, never()).save(any());
        verify(auditService, never()).record(any(), any(), any(), any(), any());
    }

    @Test
    @DisplayName("changePassword fails when new password matches current password")
    void testChangePasswordFailsSamePassword() {
        UUID userId = UUID.randomUUID();
        UserAccount user = new UserAccount();
        user.setId(userId);
        user.setPasswordHash("$2a$10$oldHashValue");

        ChangePasswordRequest request = new ChangePasswordRequest("SamePassword#1", "SamePassword#1");

        when(userAccountRepository.findById(userId)).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("SamePassword#1", "$2a$10$oldHashValue")).thenReturn(true);

        ApiException ex = assertThrows(ApiException.class, () ->
                authService.changePassword(user, request, "192.168.1.50")
        );

        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatus());
        assertEquals("New password cannot be the same as the current password", ex.getMessage());
        verify(passwordEncoder, never()).encode(anyString());
        verify(userAccountRepository, never()).save(any());
        verify(auditService, never()).record(any(), any(), any(), any(), any());
    }
}

