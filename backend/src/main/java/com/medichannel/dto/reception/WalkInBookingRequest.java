package com.medichannel.dto.reception;

import com.medichannel.enums.PaymentMethod;
import com.medichannel.enums.PaymentStatus;
import com.medichannel.validation.SriLankanNic;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record WalkInBookingRequest(
        @NotNull(message = "Session ID is required")
        UUID sessionId,

        @NotNull(message = "Patient NIC is required")
        @SriLankanNic
        String patientNic,

        PaymentStatus paymentStatus,
        PaymentMethod paymentMethod
) {}
