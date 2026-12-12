package com.medichannel.dto.admin;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record NoticeUpsertRequest(
        @NotBlank(message = "Title is required")
        @Size(max = 160, message = "Title must be at most 160 characters")
        String title,

        @NotBlank(message = "Notice body is required")
        @Size(max = 4000, message = "Notice body must be at most 4000 characters")
        String body,

        boolean published
) {}
