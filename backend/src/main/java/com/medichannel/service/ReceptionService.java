package com.medichannel.service;

import com.medichannel.dto.common.PageResponse;
import com.medichannel.dto.reception.ReceptionAppointmentResponse;
import com.medichannel.dto.reception.RecordPaymentRequest;
import com.medichannel.dto.reception.WalkInBookingRequest;
import com.medichannel.entity.Appointment;
import com.medichannel.entity.Patient;
import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.AppointmentRepository;
import com.medichannel.repository.PatientRepository;
import com.medichannel.security.HmacSha256Hasher;
import com.medichannel.realtime.ConsultationChatLock;
import com.medichannel.realtime.RealtimeSessionEvents;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.ZoneId;
import java.util.UUID;

@Service
public class ReceptionService {

    private static final ZoneId COLOMBO_ZONE = ZoneId.of("Asia/Colombo");

    private final AppointmentRepository appointmentRepository;
    private final PatientRepository patientRepository;
    private final HmacSha256Hasher hmacHasher;
    private final AppointmentService appointmentService;
    private final ConsultationChatLock lifecycleLock;
    private final RealtimeSessionEvents realtimeEvents;

    public ReceptionService(
            AppointmentRepository appointmentRepository,
            PatientRepository patientRepository,
            HmacSha256Hasher hmacHasher,
            AppointmentService appointmentService,
            ConsultationChatLock lifecycleLock,
            RealtimeSessionEvents realtimeEvents
    ) {
        this.appointmentRepository = appointmentRepository;
        this.patientRepository = patientRepository;
        this.hmacHasher = hmacHasher;
        this.appointmentService = appointmentService;
        this.lifecycleLock = lifecycleLock;
        this.realtimeEvents = realtimeEvents;
    }

    @Transactional(readOnly = true)
    public PageResponse<ReceptionAppointmentResponse> searchAppointments(
            LocalDate date,
            UUID sessionId,
            String query,
            Pageable pageable
    ) {
        LocalDate targetDate = (date != null) ? date : LocalDate.now(COLOMBO_ZONE);
        boolean hasSession = sessionId != null;
        boolean hasQuery = query != null && !query.isBlank();
        String trimmedQuery = hasQuery ? query.trim() : "";
        String bookingRefPattern = hasQuery ? "%" + trimmedQuery.toLowerCase() + "%" : "";
        String nicHash = hasQuery ? hmacHasher.hashNic(trimmedQuery) : "";

        Page<ReceptionAppointmentResponse> page = appointmentRepository
                .searchForReception(targetDate, hasSession, sessionId, hasQuery, bookingRefPattern, nicHash, pageable)
                .map(this::toResponse);

        return PageResponse.from(page);
    }

    @Transactional
    public ReceptionAppointmentResponse markArrived(UUID appointmentId) {
        // Member 4 integration: lock before reading so a concurrent close cannot be overwritten.
        lifecycleLock.appointment(appointmentId);
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Appointment not found"));

        // BR-08: Only physical appointments go through ARRIVED at reception
        if (appointment.getSession().getSessionType() != SessionType.PHYSICAL) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Only physical appointments can be checked in at reception");
        }

        if (appointment.getStatus() != AppointmentStatus.BOOKED) {
            throw new ApiException(HttpStatus.CONFLICT, "Only BOOKED appointments can be marked as ARRIVED");
        }

        if (appointment.getSession().getStatus() == SessionStatus.COMPLETED
                || appointment.getSession().getStatus() == SessionStatus.CANCELLED) {
            throw new ApiException(HttpStatus.CONFLICT, "Cannot check in to a closed session");
        }

        appointment.setStatus(AppointmentStatus.ARRIVED);
        return saveAndRefresh(appointment);
    }

    @Transactional
    public ReceptionAppointmentResponse recordPayment(UUID appointmentId, RecordPaymentRequest request) {
        lifecycleLock.appointment(appointmentId);
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Appointment not found"));

        if (appointment.getStatus() == AppointmentStatus.CANCELLED) {
            throw new ApiException(HttpStatus.CONFLICT, "Cannot record payment for a cancelled appointment");
        }

        appointment.setPaymentStatus(request.paymentStatus());
        appointment.setPaymentMethod(request.paymentMethod());
        return saveAndRefresh(appointment);
    }

    private ReceptionAppointmentResponse saveAndRefresh(Appointment appointment) {
        Appointment saved = appointmentRepository.saveAndFlush(appointment);
        // Delivery occurs after commit; rollbacks never expose an uncommitted queue/payment state.
        realtimeEvents.refreshAfterCommit(saved.getSession().getId());
        return toResponse(saved);
    }

    @Transactional
    public ReceptionAppointmentResponse bookWalkIn(WalkInBookingRequest request) {
        String nicHash = hmacHasher.hash(request.patientNic().trim().toUpperCase());
        Patient patient = patientRepository.findByNicHmac(nicHash)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Patient not found for the given NIC"));

        // Reuse AppointmentService to enforce BR-03 (locking/slot numbers), BR-04, BR-06,
        // and to trigger Member 4's real-time slot availability event (RT-02).
        Appointment booked = appointmentService.createWalkInAppointment(
                request.sessionId(),
                patient,
                request.paymentStatus(),
                request.paymentMethod()
        );

        return toResponse(booked);
    }

    private ReceptionAppointmentResponse toResponse(Appointment a) {
        var session = a.getSession();
        var patient = a.getPatient();
        return new ReceptionAppointmentResponse(
                a.getId(),
                a.getBookingReference(),
                a.getAppointmentNumber(),
                session.getId(),
                session.getDoctor().getUser().getFullName(),
                session.getRoom() != null ? session.getRoom().getName() : null,
                session.getSessionDate(),
                a.getEstimatedTime(),
                session.getSessionType(),
                patient.getId(),
                patient.getUser().getFullName(),
                patient.getPhone(),
                a.getStatus(),
                a.getPaymentStatus(),
                a.getPaymentMethod(),
                session.getFee()
        );
    }
}
