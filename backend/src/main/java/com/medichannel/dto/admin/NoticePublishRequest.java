package com.medichannel.dto.admin;

import jakarta.validation.constraints.NotNull;

public record NoticePublishRequest(
        @NotNull(message = "Published flag is required")
        Boolean published
) {}
