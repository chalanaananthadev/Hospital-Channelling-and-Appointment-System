package com.medichannel.dto.admin;

import com.medichannel.enums.FeedbackStatus;

import java.time.Instant;
import java.util.UUID;

public record AdminFeedbackResponse(
        UUID id,
        UUID appointmentId,
        String bookingReference,
        String patientName,
        String doctorName,
        int rating,
        String comment,
        FeedbackStatus status,
        Instant createdAt
) {}
