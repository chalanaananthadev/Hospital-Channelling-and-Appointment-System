package com.medichannel.dto.admin;

public record StaffCreatedResponse(
        AdminUserResponse user,
        String temporaryPassword
) {}
