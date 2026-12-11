package com.medichannel.dto.admin;

import java.util.UUID;

public record PasswordResetResponse(
        UUID userId,
        String email,
        String temporaryPassword
) {}
