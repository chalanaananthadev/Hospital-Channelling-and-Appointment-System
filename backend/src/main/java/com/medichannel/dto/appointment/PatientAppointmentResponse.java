
package com.medichannel.dto.appointment;

import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.PaymentStatus;
import com.medichannel.enums.SessionType;
import com.medichannel.enums.SessionStatus;
import com.fasterxml.jackson.annotation.JsonInclude;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

@JsonInclude(JsonInclude.Include.ALWAYS)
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
        UUID sessionId,
        // Member 4 integration: consistent private queue snapshot; null count means not applicable.
        SessionStatus sessionStatus,
        int delayMinutes,
        Integer patientsBeforeMe
) {}
