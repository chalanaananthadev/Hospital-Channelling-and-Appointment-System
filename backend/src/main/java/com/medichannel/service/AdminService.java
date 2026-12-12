package com.medichannel.service;

import com.medichannel.dto.admin.AdminDashboardResponse;
import com.medichannel.dto.admin.AuditLogResponse;
import com.medichannel.dto.admin.CreateStaffAccountRequest;
import com.medichannel.dto.admin.StaffAccountResponse;
import com.medichannel.dto.admin.StaffPasswordResetRequest;
import com.medichannel.dto.admin.StaffStatusRequest;
import com.medichannel.dto.common.PageResponse;
import com.medichannel.entity.AuditLog;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.AuditAction;
import com.medichannel.enums.Role;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.AuditLogRepository;
import com.medichannel.repository.DoctorRepository;
import com.medichannel.repository.UserAccountRepository;
import com.medichannel.security.HmacSha256Hasher;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.EnumSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Service
public class AdminService {

    private static final Set<Role> STAFF_ROLES = EnumSet.of(Role.DOCTOR, Role.MANAGER);
    private static final Set<Role> LIST_ROLES = EnumSet.of(Role.DOCTOR, Role.MANAGER, Role.ADMIN);

    private final UserAccountRepository userAccountRepository;
    private final DoctorRepository doctorRepository;
    private final AuditLogRepository auditLogRepository;
    private final PasswordEncoder passwordEncoder;
    private final HmacSha256Hasher hmacSha256Hasher;
    private final AuditService auditService;

    public AdminService(
            UserAccountRepository userAccountRepository,
            DoctorRepository doctorRepository,
            AuditLogRepository auditLogRepository,
            PasswordEncoder passwordEncoder,
            HmacSha256Hasher hmacSha256Hasher,
            AuditService auditService) {
        this.userAccountRepository = userAccountRepository;
        this.doctorRepository = doctorRepository;
        this.auditLogRepository = auditLogRepository;
        this.passwordEncoder = passwordEncoder;
        this.hmacSha256Hasher = hmacSha256Hasher;
        this.auditService = auditService;
    }

    @Transactional(readOnly = true)
    public AdminDashboardResponse dashboard() {
        Instant since = Instant.now().minus(24, ChronoUnit.HOURS);
        return new AdminDashboardResponse(
                userAccountRepository.countByRoleAndActive(Role.DOCTOR, true),
                userAccountRepository.countByRoleAndActive(Role.DOCTOR, false),
                userAccountRepository.countByRoleAndActive(Role.MANAGER, true),
                userAccountRepository.countByRoleAndActive(Role.MANAGER, false),
                userAccountRepository.countByRoleAndActive(Role.ADMIN, true),
                auditLogRepository.countByCreatedAtAfter(since),
                userAccountRepository.countByRoleInAndLockedUntilAfter(STAFF_ROLES, Instant.now())
        );
    }

    @Transactional(readOnly = true)
    public PageResponse<StaffAccountResponse> listStaff(Role roleFilter, Boolean active, int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 50));
        Role filter = roleFilter != null && LIST_ROLES.contains(roleFilter) ? roleFilter : null;
        var springPage = userAccountRepository.listStaffAccounts(LIST_ROLES, filter, active, pageable);
        List<StaffAccountResponse> items = springPage.getContent().stream()
                .map(this::toStaffResponse)
                .toList();
        return new PageResponse<>(
                items,
                springPage.getNumber(),
                springPage.getSize(),
                springPage.getTotalElements(),
                springPage.getTotalPages()
        );
    }

    @Transactional
    public StaffAccountResponse createStaff(
            UserAccount admin,
            CreateStaffAccountRequest request,
            String ipAddress
    ) {
        if (request.role() == Role.ADMIN || request.role() == Role.CUSTOMER) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Only Doctor and Manager accounts can be created here");
        }
        if (!STAFF_ROLES.contains(request.role())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Only Doctor and Manager accounts can be created here");
        }

        String emailHmac = hmacSha256Hasher.hashEmail(request.email());
        if (userAccountRepository.existsByEmailHmac(emailHmac)) {
            throw new ApiException(HttpStatus.CONFLICT, "An account with this email already exists");
        }

        try {
            UserAccount user = new UserAccount();
            user.setEmail(HmacSha256Hasher.normaliseEmail(request.email()));
            user.setEmailHmac(emailHmac);
            user.setFullName(request.fullName().trim());
            user.setPasswordHash(passwordEncoder.encode(request.temporaryPassword()));
            user.setRole(request.role());
            user.setActive(true);
            user.setMustChangePassword(true);
            userAccountRepository.save(user);

            auditService.record(admin, AuditAction.ACCOUNT_CREATED, "USER", user.getId(), ipAddress);
            return toStaffResponse(user);
        } catch (DataIntegrityViolationException ex) {
            throw new ApiException(HttpStatus.CONFLICT, "An account with this email already exists");
        }
    }

    @Transactional
    public StaffAccountResponse updateStaffStatus(
            UserAccount admin,
            UUID staffId,
            StaffStatusRequest request,
            String ipAddress
    ) {
        UserAccount target = loadManageableStaff(staffId);
        assertNotSelf(admin, target, "You cannot change the status of your own account");

        if (target.getRole() == Role.ADMIN) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Administrator accounts cannot be changed from this console");
        }

        boolean next = Boolean.TRUE.equals(request.active());
        if (target.isActive() == next) {
            return toStaffResponse(target);
        }

        target.setActive(next);
        if (!next) {
            target.setFailedLoginAttempts(0);
            target.setLockedUntil(null);
        }
        userAccountRepository.save(target);

        auditService.record(
                admin,
                next ? AuditAction.ACCOUNT_ACTIVATED : AuditAction.ACCOUNT_DEACTIVATED,
                "USER",
                target.getId(),
                ipAddress
        );
        return toStaffResponse(target);
    }

    @Transactional
    public StaffAccountResponse resetStaffPassword(
            UserAccount admin,
            UUID staffId,
            StaffPasswordResetRequest request,
            String ipAddress
    ) {
        UserAccount target = loadManageableStaff(staffId);
        assertNotSelf(admin, target, "You cannot reset your own password from this screen");

        if (target.getRole() == Role.ADMIN) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Administrator passwords cannot be reset from this console");
        }

        target.setPasswordHash(passwordEncoder.encode(request.temporaryPassword()));
        target.setMustChangePassword(true);
        target.setFailedLoginAttempts(0);
        target.setLockedUntil(null);
        userAccountRepository.save(target);

        auditService.record(admin, AuditAction.ADMIN_PASSWORD_RESET, "USER", target.getId(), ipAddress);
        return toStaffResponse(target);
    }

    @Transactional(readOnly = true)
    public PageResponse<AuditLogResponse> listAuditLogs(AuditAction action, int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 100));
        var springPage = auditLogRepository.listRecent(action, pageable);
        List<AuditLogResponse> items = springPage.getContent().stream()
                .map(this::toAuditResponse)
                .toList();
        return new PageResponse<>(
                items,
                springPage.getNumber(),
                springPage.getSize(),
                springPage.getTotalElements(),
                springPage.getTotalPages()
        );
    }

    private UserAccount loadManageableStaff(UUID staffId) {
        UserAccount target = userAccountRepository.findById(staffId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Staff account not found"));
        if (!LIST_ROLES.contains(target.getRole())) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Staff account not found");
        }
        return target;
    }

    private static void assertNotSelf(UserAccount admin, UserAccount target, String message) {
        if (admin.getId().equals(target.getId())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, message);
        }
    }

    private StaffAccountResponse toStaffResponse(UserAccount user) {
        Instant now = Instant.now();
        boolean doctorLinked = user.getRole() == Role.DOCTOR
                && doctorRepository.existsByUserId(user.getId());
        return new StaffAccountResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole(),
                user.isActive(),
                user.isMustChangePassword(),
                user.isLocked(now),
                user.getLockedUntil(),
                user.getFailedLoginAttempts(),
                user.getLastLoginAt(),
                user.getCreatedAt(),
                doctorLinked
        );
    }

    private AuditLogResponse toAuditResponse(AuditLog log) {
        UserAccount actor = log.getUser();
        return new AuditLogResponse(
                log.getId(),
                log.getAction(),
                log.getEntityType(),
                log.getEntityId(),
                log.getIpAddress(),
                log.getCreatedAt(),
                actor != null ? actor.getId() : null,
                actor != null ? actor.getFullName() : "System",
                actor != null ? actor.getRole() : null
        );
    }
}