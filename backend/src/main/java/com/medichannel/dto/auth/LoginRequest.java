package com.medichannel.dto.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record LoginRequest(
                @NotBlank @Email String email,
                @NotBlank @Size(max = 72) String password,
                @NotBlank @Pattern(regexp = "patient|staff", message = "Invalid portal") String portal) {
}
