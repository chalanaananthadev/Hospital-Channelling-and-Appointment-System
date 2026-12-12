package com.medichannel.dto.admin;

import com.medichannel.validation.StrongPassword;
import jakarta.validation.constraints.Size;

public record StaffPasswordResetRequest(
        @StrongPassword @Size(max = 72) String temporaryPassword
) {
}