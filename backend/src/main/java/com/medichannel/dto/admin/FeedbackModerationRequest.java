package com.medichannel.dto.admin;

import com.medichannel.enums.FeedbackStatus;
import jakarta.validation.constraints.NotNull;

public record FeedbackModerationRequest(
        @NotNull(message = "Feedback status is required")
        FeedbackStatus status
) {}
