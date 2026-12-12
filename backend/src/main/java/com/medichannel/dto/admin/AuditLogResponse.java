package com.medichannel.dto.admin;

import com.medichannel.enums.AuditAction;
import com.medichannel.enums.Role;

import java.time.Instant;
import java.util.UUID;

public record AuditLogResponse(
        UUID id,
        AuditAction action,
        String entityType,
        UUID entityId,
        String ipAddress,
        Instant createdAt,
        UUID actorId,
        String actorName,
        String actorEmail,
        Role actorRole
) {
}