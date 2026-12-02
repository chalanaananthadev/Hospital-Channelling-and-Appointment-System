
package com.medichannel.dto.appointment;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public record BookingRequest(

        @NotNull(message = "Session ID is required")
        UUID sessionId,

        @NotBlank(message = "Reason for visit is required")
        @Size(max = 1000, message = "Reason must not exceed 1000 characters")
        String reasonForVisit

) {
}
