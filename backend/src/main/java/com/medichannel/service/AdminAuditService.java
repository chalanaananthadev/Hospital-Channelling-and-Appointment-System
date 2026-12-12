package com.medichannel.service;

import com.medichannel.dto.admin.AuditLogResponse;
import com.medichannel.dto.common.PageResponse;
import com.medichannel.entity.AuditLog;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.AuditAction;
import com.medichannel.repository.AuditLogRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Locale;

@Service
public class AdminAuditService {

    private static final ZoneId COLOMBO_ZONE = ZoneId.of("Asia/Colombo");
    private static final Instant MAX_INSTANT = Instant.parse("2100-01-01T00:00:00Z");

    private final AuditLogRepository auditLogRepository;

    public AdminAuditService(AuditLogRepository auditLogRepository) {
        this.auditLogRepository = auditLogRepository;
    }

    @Transactional(readOnly = true)
    public PageResponse<AuditLogResponse> listAuditLogs(
            AuditAction action,
            LocalDate fromDate,
            LocalDate toDate,
            String ipAddress,
            int page,
            int size
    ) {
        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);
        Pageable pageable = PageRequest.of(safePage, safeSize);

        boolean hasAction = action != null;
        AuditAction safeAction = hasAction ? action : AuditAction.LOGIN_SUCCESS;

        Instant fromInstant = (fromDate != null)
                ? fromDate.atStartOfDay(COLOMBO_ZONE).toInstant()
                : Instant.EPOCH;
        Instant toInstant = (toDate != null)
                ? toDate.plusDays(1).atStartOfDay(COLOMBO_ZONE).toInstant()
                : MAX_INSTANT;

        boolean hasIp = ipAddress != null && !ipAddress.isBlank();
        String ipPattern = hasIp ? "%" + ipAddress.trim().toLowerCase(Locale.ROOT) + "%" : "";

        Page<AuditLogResponse> result = auditLogRepository
                .searchAuditLogs(hasAction, safeAction, fromInstant, toInstant, hasIp, ipPattern, pageable)
                .map(this::toResponse);

        return PageResponse.from(result);
    }

    private AuditLogResponse toResponse(AuditLog log) {
        UserAccount user = log.getUser();
        return new AuditLogResponse(
                log.getId(),
                log.getAction(),
                log.getEntityType(),
                log.getEntityId(),
                log.getIpAddress(),
                log.getCreatedAt(),
                user == null ? null : user.getId(),
                user == null ? "System" : user.getFullName(),
                user == null ? null : user.getEmail(),
                user == null ? null : user.getRole()
        );
    }
}
