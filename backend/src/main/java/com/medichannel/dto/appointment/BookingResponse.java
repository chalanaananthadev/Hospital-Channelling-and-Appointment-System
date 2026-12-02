
package com.medichannel.dto.appointment;

import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.PaymentStatus;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

public record BookingResponse(
        UUID appointmentId,
        String bookingReference,
        int appointmentNumber,
        String doctorName,
        String specialisation,
        LocalDate sessionDate,
        LocalTime sessionStartTime,
        LocalTime estimatedTime,
        String sessionType,
        BigDecimal consultationFee,
        AppointmentStatus status,
        PaymentStatus paymentStatus
) {
}
