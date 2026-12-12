package com.medichannel.dto.admin;

import jakarta.validation.constraints.NotNull;

public record StaffStatusRequest(@NotNull Boolean active) {
}