package com.medichannel.dto.admin;

import com.medichannel.enums.AuditAction;
import com.medichannel.enums.Role;

import java.time.Instant;
import java.util.UUID;

public record AuditLogResponse(
        UUID id,
        UUID userId,
        String userFullName,
        String userEmail,
        Role userRole,
        AuditAction action,
        String entityType,
        UUID entityId,
        String ipAddress,
        Instant createdAt
) {}
