package com.medichannel.service;

import com.medichannel.dto.admin.AdminUserResponse;
import com.medichannel.dto.admin.CreateStaffRequest;
import com.medichannel.dto.admin.PasswordResetResponse;
import com.medichannel.dto.admin.StaffCreatedResponse;
import com.medichannel.dto.common.PageResponse;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.AuditAction;
import com.medichannel.enums.Role;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.UserAccountRepository;
import com.medichannel.security.HmacSha256Hasher;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.Instant;
import java.util.List;
import java.util.Locale;
import java.util.UUID;

@Service
public class AdminUserService {

    private static final String UPPER = "ABCDEFGHJKLMNPQRSTUVWXYZ";
    private static final String LOWER = "abcdefghijkmnopqrstuvwxyz";
    private static final String DIGITS = "23456789";
    private static final String SYMBOLS = "@#$%!&*";
    private static final String ALL = UPPER + LOWER + DIGITS + SYMBOLS;

    private final SecureRandom secureRandom = new SecureRandom();
    private final UserAccountRepository userAccountRepository;
    private final PasswordEncoder passwordEncoder;
    private final HmacSha256Hasher hmacSha256Hasher;
    private final AuditService auditService;

    public AdminUserService(
            UserAccountRepository userAccountRepository,
            PasswordEncoder passwordEncoder,
            HmacSha256Hasher hmacSha256Hasher,
            AuditService auditService
    ) {
        this.userAccountRepository = userAccountRepository;
        this.passwordEncoder = passwordEncoder;
        this.hmacSha256Hasher = hmacSha256Hasher;
        this.auditService = auditService;
    }

    @Transactional(readOnly = true)
    public PageResponse<AdminUserResponse> listUsers(
            Role role,
            Boolean active,
            String search,
            int page,
            int size
    ) {
        String needle = (search == null || search.isBlank())
                ? null
                : search.trim().toLowerCase(Locale.ROOT);
        Instant now = Instant.now();

        List<AdminUserResponse> filtered = userAccountRepository
                .findAll(Sort.by(Sort.Direction.DESC, "createdAt"))
                .stream()
                .filter(u -> role == null || u.getRole() == role)
                .filter(u -> active == null || u.isActive() == active)
                .map(u -> toResponse(u, now))
                .filter(u -> needle == null
                        || containsIgnoreCase(u.fullName(), needle)
                        || containsIgnoreCase(u.email(), needle))
                .toList();

        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);
        int total = filtered.size();
        int fromIndex = Math.min(safePage * safeSize, total);
        int toIndex = Math.min(fromIndex + safeSize, total);
        int totalPages = total == 0 ? 0 : (int) Math.ceil((double) total / safeSize);

        return new PageResponse<>(
                List.copyOf(filtered.subList(fromIndex, toIndex)),
                safePage,
                safeSize,
                total,
                totalPages
        );
    }

    @Transactional
    public StaffCreatedResponse createStaffAccount(
            CreateStaffRequest request,
            UserAccount actor,
            String ipAddress
    ) {
        if (request.role() != Role.DOCTOR && request.role() != Role.MANAGER) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Admin can only create DOCTOR or MANAGER accounts"
            );
        }

        String normalisedEmail = HmacSha256Hasher.normaliseEmail(request.email());
        String emailHmac = hmacSha256Hasher.hashEmail(normalisedEmail);

        if (userAccountRepository.existsByEmailHmac(emailHmac)) {
            throw new ApiException(HttpStatus.CONFLICT, "An account with this email already exists");
        }

        String tempPassword = generateTemporaryPassword();

        UserAccount user = new UserAccount();
        user.setEmail(normalisedEmail);
        user.setEmailHmac(emailHmac);
        user.setFullName(request.fullName().trim());
        user.setPasswordHash(passwordEncoder.encode(tempPassword));
        user.setRole(request.role());
        user.setActive(true);
        user.setMustChangePassword(true);

        UserAccount saved = userAccountRepository.save(user);
        auditService.record(actor, AuditAction.ACCOUNT_CREATED, "USER", saved.getId(), ipAddress);

        return new StaffCreatedResponse(toResponse(saved, Instant.now()), tempPassword);
    }

    @Transactional
    public AdminUserResponse updateUserStatus(
            UUID targetUserId,
            boolean active,
            UserAccount actor,
            String ipAddress
    ) {
        if (targetUserId.equals(actor.getId())) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "You cannot activate or deactivate your own account"
            );
        }

        UserAccount target = userAccountRepository.findById(targetUserId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));

        target.setActive(active);
        if (active) {
            target.setFailedLoginAttempts(0);
            target.setLockedUntil(null);
        }

        UserAccount saved = userAccountRepository.save(target);
        auditService.record(actor, AuditAction.ACCOUNT_UPDATED, "USER", saved.getId(), ipAddress);

        return toResponse(saved, Instant.now());
    }

    @Transactional
    public PasswordResetResponse resetStaffPassword(
            UUID targetUserId,
            UserAccount actor,
            String ipAddress
    ) {
        if (targetUserId.equals(actor.getId())) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Use the change-password screen to update your own password"
            );
        }

        UserAccount target = userAccountRepository.findById(targetUserId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));

        if (target.getRole() != Role.DOCTOR && target.getRole() != Role.MANAGER) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Password reset is only available for DOCTOR and MANAGER staff accounts"
            );
        }

        String tempPassword = generateTemporaryPassword();
        target.setPasswordHash(passwordEncoder.encode(tempPassword));
        target.setMustChangePassword(true);
        target.setFailedLoginAttempts(0);
        target.setLockedUntil(null);

        userAccountRepository.save(target);
        auditService.record(actor, AuditAction.PASSWORD_CHANGED, "USER", target.getId(), ipAddress);

        return new PasswordResetResponse(target.getId(), target.getEmail(), tempPassword);
    }

    /**
     * Generates a 12-character temporary password satisfying BR-10
     * (8+ chars with uppercase, lowercase, digit, and symbol).
     */
    private String generateTemporaryPassword() {
        char[] chars = new char[12];
        chars[0] = UPPER.charAt(secureRandom.nextInt(UPPER.length()));
        chars[1] = LOWER.charAt(secureRandom.nextInt(LOWER.length()));
        chars[2] = DIGITS.charAt(secureRandom.nextInt(DIGITS.length()));
        chars[3] = SYMBOLS.charAt(secureRandom.nextInt(SYMBOLS.length()));
        for (int i = 4; i < chars.length; i++) {
            chars[i] = ALL.charAt(secureRandom.nextInt(ALL.length()));
        }
        // Shuffle so required character classes are not always at the start
        for (int i = chars.length - 1; i > 0; i--) {
            int j = secureRandom.nextInt(i + 1);
            char tmp = chars[i];
            chars[i] = chars[j];
            chars[j] = tmp;
        }
        return new String(chars);
    }

    private boolean containsIgnoreCase(String value, String lowerNeedle) {
        return value != null && value.toLowerCase(Locale.ROOT).contains(lowerNeedle);
    }

    private AdminUserResponse toResponse(UserAccount u, Instant now) {
        return new AdminUserResponse(
                u.getId(),
                u.getFullName(),
                u.getEmail(),
                u.getRole(),
                u.isActive(),
                u.isMustChangePassword(),
                u.isLocked(now),
                u.getLastLoginAt(),
                u.getCreatedAt()
        );
    }
}
