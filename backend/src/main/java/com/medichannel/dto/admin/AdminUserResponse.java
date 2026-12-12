package com.medichannel.dto.admin;

import com.medichannel.enums.Role;

import java.time.Instant;
import java.util.UUID;

public record AdminUserResponse(
        UUID id,
        String fullName,
        String email,
        Role role,
        boolean active,
        boolean mustChangePassword,
        boolean locked,
        Instant lastLoginAt,
        Instant createdAt
) {}
