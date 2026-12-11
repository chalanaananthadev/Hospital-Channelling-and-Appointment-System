package com.medichannel.dto.admin;

import java.time.Instant;
import java.util.UUID;

public record AdminNoticeResponse(
        UUID id,
        String title,
        String body,
        boolean published,
        Instant publishedAt,
        String createdByName,
        Instant createdAt,
        Instant updatedAt
) {}
