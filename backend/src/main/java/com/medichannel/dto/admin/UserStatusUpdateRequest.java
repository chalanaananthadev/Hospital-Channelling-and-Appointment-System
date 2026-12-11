package com.medichannel.dto.admin;

import jakarta.validation.constraints.NotNull;

public record UserStatusUpdateRequest(
        @NotNull(message = "Active status is required")
        Boolean active
) {}
