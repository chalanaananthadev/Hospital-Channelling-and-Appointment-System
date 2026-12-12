package com.medichannel.dto.reception;

import com.medichannel.enums.PaymentMethod;
import com.medichannel.enums.PaymentStatus;
import jakarta.validation.constraints.NotNull;

public record RecordPaymentRequest(
        @NotNull(message = "Payment status is required")
        PaymentStatus paymentStatus,

        @NotNull(message = "Payment method is required")
        PaymentMethod paymentMethod
) {}
