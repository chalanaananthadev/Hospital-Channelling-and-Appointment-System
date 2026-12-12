package com.medichannel.dto.admin;

import com.medichannel.enums.Role;
import com.medichannel.validation.StrongPassword;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CreateStaffAccountRequest(
        @NotBlank @Size(max = 120) String fullName,
        @NotBlank @Email String email,
        @NotNull Role role,
        @StrongPassword @Size(max = 72) String temporaryPassword
) {
}