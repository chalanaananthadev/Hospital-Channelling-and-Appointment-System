package com.medichannel.dto.reception;

import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.PaymentMethod;
import com.medichannel.enums.PaymentStatus;
import com.medichannel.enums.SessionType;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

public record ReceptionAppointmentResponse(
        UUID appointmentId,
        String bookingReference,
        Integer appointmentNumber,
        UUID sessionId,
        String doctorName,
        String roomName,
        LocalDate sessionDate,
        LocalTime estimatedTime,
        SessionType sessionType,
        UUID patientId,
        String patientName,
        String patientPhone,
        AppointmentStatus status,
        PaymentStatus paymentStatus,
        PaymentMethod paymentMethod,
        BigDecimal fee
) {}
