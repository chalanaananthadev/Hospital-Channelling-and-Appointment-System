
package com.medichannel.dto.appointment;

import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.PaymentStatus;
import com.medichannel.enums.SessionType;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

public record PatientAppointmentResponse(
        UUID appointmentId,
        String bookingReference,
        int appointmentNumber,
        String doctorName,
        String specialisationName,
        LocalDate sessionDate,
        LocalTime startTime,
        LocalTime estimatedTime,
        SessionType sessionType,
        BigDecimal fee,
        String roomName,
        Integer nowServing,
        AppointmentStatus status,
        PaymentStatus paymentStatus,
        UUID sessionId // Member 4 integration: correlate this booking with its public live-session topic.
) {}
