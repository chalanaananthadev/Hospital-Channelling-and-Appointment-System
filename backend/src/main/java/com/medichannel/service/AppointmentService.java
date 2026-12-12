
package com.medichannel.service;

import com.medichannel.dto.appointment.BookingRequest;
import com.medichannel.dto.appointment.BookingResponse;
import com.medichannel.dto.appointment.PatientAppointmentResponse;
import com.medichannel.entity.Appointment;
import com.medichannel.entity.ChannelSession;
import com.medichannel.entity.Patient;
import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.PaymentStatus;
import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;
import com.medichannel.event.SessionChangedEvent;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.AppointmentRepository;
import com.medichannel.repository.ChannelSessionRepository;
import com.medichannel.repository.PatientRepository;
import com.medichannel.enums.PaymentMethod;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.annotation.Isolation;

import java.time.Instant;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.List;
import java.util.UUID;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AppointmentService {

    private static final ZoneId COLOMBO_ZONE =
            ZoneId.of("Asia/Colombo");

    private final AppointmentRepository appointmentRepository;
    private final ChannelSessionRepository sessionRepository;
    private final PatientRepository patientRepository;
    private final ApplicationEventPublisher eventPublisher;

    public AppointmentService(
            AppointmentRepository appointmentRepository,
            ChannelSessionRepository sessionRepository,
            PatientRepository patientRepository,
            ApplicationEventPublisher eventPublisher
    ) {
        this.appointmentRepository = appointmentRepository;
        this.sessionRepository = sessionRepository;
        this.patientRepository = patientRepository;
        this.eventPublisher = eventPublisher;
    }

    @Transactional
    public BookingResponse bookAppointment(
            UUID userId,
            BookingRequest request
    ) {

        // 1. Find logged-in patient.
        Patient patient = patientRepository.findByUserId(userId)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "Patient record not found"
                ));

        // 2. Lock session.
        ChannelSession session = sessionRepository
                .findByIdForUpdate(request.sessionId())
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "Session not found"
                ));

        // 3. Check session status.
        if (session.getStatus() != SessionStatus.OPEN) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "This session is not open for booking"
            );
        }

        // 4. Check booking deadline.
        LocalDateTime now = LocalDateTime.now(COLOMBO_ZONE);

        LocalDateTime sessionStart = session.getSessionDate()
                .atTime(session.getStartTime());

        long cutoffMinutes =
                session.getSessionType() == SessionType.PHYSICAL
                        ? 60 : 30;

        LocalDateTime bookingDeadline =
                sessionStart.minusMinutes(cutoffMinutes);

        if (!now.isBefore(bookingDeadline)) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "Booking is closed for this session"
            );
        }

        // 5. Check existing appointments.
        List<Appointment> existingAppointments =
                appointmentRepository.findBySessionIdOrderByAppointmentNumberAsc(
                        session.getId()
                );

        boolean alreadyBooked = existingAppointments.stream()
                .anyMatch(a ->
                        a.getPatient().getId().equals(patient.getId())
                                && a.getStatus() != AppointmentStatus.CANCELLED
                );

        if (alreadyBooked) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "You already have an active appointment in this session"
            );
        }

        // 6. Check available capacity.
        long activeAppointments =
                appointmentRepository.countActiveBySessionId(
                        session.getId()
                );

        if (activeAppointments >= session.getMaxPatients()) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "This session is fully booked"
            );
        }

        // 7. Generate appointment number.
        int appointmentNumber =
                appointmentRepository.findMaxNumberBySessionId(
                        session.getId()
                ) + 1;

        if (appointmentNumber > session.getMaxPatients()) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "No appointment numbers are available"
            );
        }

        // 8. Calculate estimated consultation time.
        long estimatedMinutes =
                (long) (appointmentNumber - 1)
                        * session.getMinutesPerPatient()
                        + session.getDelayMinutes();

        var estimatedTime = session.getStartTime()
                .plusMinutes(estimatedMinutes);

        // 9. Create appointment.
        Appointment appointment = new Appointment();

        appointment.setSession(session);
        appointment.setPatient(patient);
        appointment.setAppointmentNumber(appointmentNumber);
        appointment.setAppointmentType(session.getSessionType());
        appointment.setReasonForVisit(
                request.reasonForVisit().trim()
        );
        appointment.setEstimatedTime(estimatedTime);
        appointment.setStatus(AppointmentStatus.BOOKED);
        appointment.setPaymentStatus(PaymentStatus.PENDING);

        appointment.setBookingReference(
                generateBookingReference()
        );

        // 10. Save appointment.
        Appointment saved = appointmentRepository.saveAndFlush(
                appointment
        );

        // 11. Calculate remaining slots.
        int numbersLeft = session.getMaxPatients()
                - (int) appointmentRepository.countActiveBySessionId(
                        session.getId()
                );

        // 12. Publish session update.
        eventPublisher.publishEvent(new SessionChangedEvent(
                session.getId(),
                SessionChangedEvent.ChangeType.UPDATED,
                session.getStatus(),
                session.getDelayMinutes(),
                numbersLeft,
                List.of()
        ));

        // 13. Return booking response.
        return new BookingResponse(
                saved.getId(),
                saved.getBookingReference(),
                saved.getAppointmentNumber(),
                session.getDoctor().getUser().getFullName(),
                session.getDoctor().getSpecialisation().getName(),
                session.getSessionDate(),
                session.getStartTime(),
                saved.getEstimatedTime(),
                session.getSessionType().name(),
                session.getFee(),
                saved.getStatus(),
                saved.getPaymentStatus()
        );
    }

    @Transactional
    public Appointment createWalkInAppointment(
            UUID sessionId,
            Patient patient,
            PaymentStatus paymentStatus,
            PaymentMethod paymentMethod
    ) {
        // 1. Lock session (BR-03 concurrency lock).
        ChannelSession session = sessionRepository
                .findByIdForUpdate(sessionId)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "Session not found"
                ));

        // 2. Check session status (allow OPEN or IN_PROGRESS for reception walk-ins).
        if (session.getStatus() != SessionStatus.OPEN
                && session.getStatus() != SessionStatus.IN_PROGRESS) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "This session is not open for walk-in booking"
            );
        }

        // 3. BR-04: Single active appointment per patient per session.
        List<Appointment> existingAppointments =
                appointmentRepository.findBySessionIdOrderByAppointmentNumberAsc(
                        session.getId()
                );

        boolean alreadyBooked = existingAppointments.stream()
                .anyMatch(a ->
                        a.getPatient().getId().equals(patient.getId())
                                && a.getStatus() != AppointmentStatus.CANCELLED
                );

        if (alreadyBooked) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "Patient already has an active appointment in this session"
            );
        }

        // 4. Check available capacity.
        long activeAppointments =
                appointmentRepository.countActiveBySessionId(
                        session.getId()
                );

        if (activeAppointments >= session.getMaxPatients()) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "This session is fully booked"
            );
        }

        // 5. BR-03: Generate next sequential appointment number.
        int appointmentNumber =
                appointmentRepository.findMaxNumberBySessionId(
                        session.getId()
                ) + 1;

        if (appointmentNumber > session.getMaxPatients()) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "No appointment numbers are available"
            );
        }

        // 6. BR-06: Calculate estimated consultation time.
        long estimatedMinutes =
                (long) (appointmentNumber - 1)
                        * session.getMinutesPerPatient()
                        + session.getDelayMinutes();

        var estimatedTime = session.getStartTime()
                .plusMinutes(estimatedMinutes);

        // 7. Build appointment (physical walk-ins start as ARRIVED).
        Appointment appointment = new Appointment();
        appointment.setSession(session);
        appointment.setPatient(patient);
        appointment.setAppointmentNumber(appointmentNumber);
        appointment.setAppointmentType(session.getSessionType());
        appointment.setReasonForVisit("Walk-in");
        appointment.setEstimatedTime(estimatedTime);
        appointment.setStatus(
                session.getSessionType() == SessionType.PHYSICAL
                        ? AppointmentStatus.ARRIVED
                        : AppointmentStatus.BOOKED
        );
        appointment.setPaymentStatus(
                paymentStatus != null ? paymentStatus : PaymentStatus.PENDING
        );
        appointment.setPaymentMethod(paymentMethod);
        appointment.setBookingReference(generateBookingReference());

        // 8. Save appointment.
        Appointment saved = appointmentRepository.saveAndFlush(appointment);

        // 9. Recalculate remaining slots and publish RT-02 real-time update.
        int numbersLeft = session.getMaxPatients()
                - (int) appointmentRepository.countActiveBySessionId(
                session.getId()
        );

        eventPublisher.publishEvent(new SessionChangedEvent(
                session.getId(),
                SessionChangedEvent.ChangeType.UPDATED,
                session.getStatus(),
                session.getDelayMinutes(),
                numbersLeft,
                List.of()
        ));

        return saved;
    }

    // Generate booking reference.
    private String generateBookingReference() {
        return "MC-" + UUID.randomUUID()
                .toString()
                .replace("-", "")
                .substring(0, 17)
                .toUpperCase();
    }

    // Get logged-in patient's appointments.
    @Transactional(readOnly = true, isolation = Isolation.REPEATABLE_READ)
    public List<PatientAppointmentResponse> getMyAppointments(
            UUID userId
    ) {

        // IMPORTANT: Matches AppointmentRepository method name.
        List<Appointment> appointments =
                appointmentRepository.findMyAppointments(userId);

        // Member 4 integration: one scalar batch for running, ready appointments, not one query per card.
        // Repeatable-read keeps the owned list, session state and queue rows on the same DB snapshot.
        var sessionIds = appointments.stream().filter(this::isWaitingInRunningQueue)
                .map(a -> a.getSession().getId()).collect(Collectors.toSet());
        Map<UUID, List<AppointmentRepository.QueuePositionRow>> positions = sessionIds.isEmpty()
                ? Map.of() : appointmentRepository.findQueuePositions(sessionIds).stream()
                        .collect(Collectors.groupingBy(AppointmentRepository.QueuePositionRow::getSessionId));

        return appointments.stream()
                .map(appointment -> {

                    ChannelSession session = appointment.getSession();

                    String roomName = session.getRoom() != null
                            ? session.getRoom().getName()
                            : "Online";

                    return new PatientAppointmentResponse(
                            appointment.getId(),
                            appointment.getBookingReference(),
                            appointment.getAppointmentNumber(),
                            session.getDoctor().getUser().getFullName(),
                            session.getDoctor().getSpecialisation().getName(),
                            session.getSessionDate(),
                            session.getStartTime(),
                            appointment.getEstimatedTime(),
                            appointment.getAppointmentType(),
                            session.getFee(),
                            roomName,
                            session.getNowServing() != null && session.getNowServing() > 0 ? session.getNowServing() : null,
                            appointment.getStatus(),
                            appointment.getPaymentStatus(),
                            session.getId(),
                            session.getStatus(),
                            session.getDelayMinutes(),
                            patientsBefore(appointment, positions.getOrDefault(session.getId(), List.of()))
                    );
                })
                .toList();
    }

    private boolean isWaitingInRunningQueue(Appointment appointment) {
        return appointment.getSession().getStatus() == SessionStatus.IN_PROGRESS
                && appointment.getStatus() == readyStatus(appointment.getAppointmentType());
    }

    private AppointmentStatus readyStatus(SessionType type) {
        return type == SessionType.PHYSICAL ? AppointmentStatus.ARRIVED : AppointmentStatus.BOOKED;
    }

    private Integer patientsBefore(Appointment target, List<AppointmentRepository.QueuePositionRow> queue) {
        if (target.getSession().getStatus() != SessionStatus.IN_PROGRESS) return null;
        if (target.getStatus() == AppointmentStatus.IN_CONSULTATION) return 0;
        if (!isWaitingInRunningQueue(target)) return null;
        return Math.toIntExact(queue.stream()
                .filter(row -> row.getSessionId().equals(target.getSession().getId()))
                .filter(row -> !row.getAppointmentId().equals(target.getId()))
                .filter(row -> row.getStatus() == AppointmentStatus.IN_CONSULTATION
                        || (row.getAppointmentNumber() < target.getAppointmentNumber()
                            && row.getStatus() == readyStatus(target.getAppointmentType())))
                .count());
    }

    @Transactional
    public void cancelAppointment(
        UUID userId,
        UUID appointmentId
) {

    // 1. Find appointment.
    Appointment appointment = appointmentRepository
            .findWithDetailsById(appointmentId)
            .orElseThrow(() -> new ApiException(
                    HttpStatus.NOT_FOUND,
                    "Appointment not found"
            ));

    // 2. Verify appointment belongs to logged-in patient.
    if (!appointment.getPatient().getUser().getId().equals(userId)) {
        throw new ApiException(
                HttpStatus.NOT_FOUND,
                "Appointment not found"
        );
    }

    // 3. Check appointment status.
    if (appointment.getStatus() != AppointmentStatus.BOOKED) {
        throw new ApiException(
                HttpStatus.CONFLICT,
                "Only booked appointments can be cancelled"
        );
    }

    // 4. Check payment status.
    if (appointment.getPaymentStatus() != PaymentStatus.PENDING) {
        throw new ApiException(
                HttpStatus.CONFLICT,
                "Only unpaid appointments can be cancelled"
        );
    }

    // 5. Check 3-hour cancellation deadline.
    LocalDateTime now = LocalDateTime.now(COLOMBO_ZONE);

    LocalDateTime sessionStart = appointment.getSession()
            .getSessionDate()
            .atTime(appointment.getSession().getStartTime());

    if (!now.isBefore(sessionStart.minusHours(3))) {
        throw new ApiException(
                HttpStatus.CONFLICT,
                "Appointments cannot be cancelled within 3 hours of the session"
        );
    }

    // 6. Lock session.
    UUID sessionId = appointment.getSession().getId();

    ChannelSession session = sessionRepository
            .findByIdForUpdate(sessionId)
            .orElseThrow(() -> new ApiException(
                    HttpStatus.NOT_FOUND,
                    "Session not found"
            ));

    // 7. Cancel appointment (do not delete).
    appointment.setStatus(AppointmentStatus.CANCELLED);
    appointment.setCancelledAt(Instant.now());

    appointmentRepository.saveAndFlush(appointment);

    // 8. Calculate remaining slots.
    int numbersLeft = session.getMaxPatients()
            - (int) appointmentRepository.countActiveBySessionId(
                    sessionId
            );

    // 9. Notify session updates.
    eventPublisher.publishEvent(new SessionChangedEvent(
            sessionId,
            SessionChangedEvent.ChangeType.UPDATED,
            session.getStatus(),
            session.getDelayMinutes(),
            numbersLeft,
            List.of()
    ));
}



}
