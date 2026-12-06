package com.medichannel.dto.feedback;

import com.medichannel.enums.FeedbackStatus;

import java.time.Instant;
import java.util.UUID;

public record FeedbackResponse(
        UUID id,
        UUID appointmentId,
        UUID doctorId,
        String doctorName,
        int rating,
        String comment,
        FeedbackStatus status,
        Instant createdAt
) {}