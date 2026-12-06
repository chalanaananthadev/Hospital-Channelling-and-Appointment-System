package com.medichannel.realtime;

import com.medichannel.entity.*;
import com.medichannel.enums.*;
import com.medichannel.event.*;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.*;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.*;
import java.util.*;

/** Private in-app notifications. Team contract: docs/member4-realtime-proposal/integration-guide.md. */
@Service
public class NotificationService {
    public record Stored(UUID userId, UUID notificationId, String kind) {}
    private final AppNotificationRepository notifications;
    private final AppointmentRepository appointments;
    private final UserAccountRepository users;
    private final ApplicationEventPublisher events;

    public NotificationService(AppNotificationRepository notifications, AppointmentRepository appointments,
            UserAccountRepository users, ApplicationEventPublisher events) {
        this.notifications = notifications; this.appointments = appointments;
        this.users = users; this.events = events;
    }

    @Transactional(readOnly = true)
    public RealtimeModels.NotificationPage list(UUID userId) {
        var items = notifications.findByUserIdOrderByCreatedAtDesc(userId, PageRequest.of(0, 50))
                .stream().map(this::toDto).toList();
        return new RealtimeModels.NotificationPage(items, notifications.countByUserIdAndReadFalse(userId));
    }

    @Transactional
    public void markRead(UUID id, UUID userId) {
        var notification = notifications.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Notification not found"));
        if (!notification.isRead()) {
            notification.setRead(true);
            notifications.saveAndFlush(notification);
            events.publishEvent(new Stored(userId, id, "READ"));
        }
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void createQueueNotifications(QueueUpdatedEvent event) {
        if (event.actionType() != QueueUpdatedEvent.ActionType.PATIENT_CALLED || event.appointmentId() == null) return;
        Appointment called = appointments.findWithDetailsById(event.appointmentId()).orElse(null);
        if (called == null || !called.getSession().getId().equals(event.sessionId())) return;
        UUID calledOwner = called.getPatient().getUser().getId();
        if (calledOwner.equals(event.calledPatientUserId())) {
            create(calledOwner, called, NotificationType.CALLED, "Your number has been called",
                    "Please attend your consultation now. Check your appointment for details.");
            if (called.getAppointmentType() == SessionType.ONLINE) {
                create(calledOwner, called, NotificationType.CONSULTATION_STARTED, "Your online consultation has started",
                        "Your doctor has started your appointment. Open your appointment to view its current state.");
            }
        }
        if (event.threeAwayPatientUserId() != null && event.nowServing() != null) {
            // Preserve Member 2's rule: three appointment numbers ahead, with an active booking.
            appointments.findBySessionIdOrderByAppointmentNumberAsc(event.sessionId()).stream()
                    .filter(a -> a.getAppointmentNumber() == event.nowServing() + 3)
                    .filter(a -> a.getStatus() == AppointmentStatus.BOOKED || a.getStatus() == AppointmentStatus.ARRIVED)
                    .filter(a -> event.threeAwayPatientUserId().equals(a.getPatient().getUser().getId()))
                    .findFirst().ifPresent(a -> create(event.threeAwayPatientUserId(), a,
                            NotificationType.THREE_AWAY, "You are three numbers away", "Please be ready for your consultation."));
        }
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void createSessionNotifications(SessionChangedEvent event) {
        boolean delayed = event.changeType() == SessionChangedEvent.ChangeType.DELAYED;
        boolean cancelled = event.changeType() == SessionChangedEvent.ChangeType.CANCELLED;
        if ((!delayed && !cancelled) || event.affectedPatientUserIds() == null) return;
        var bookings = appointments.findBySessionIdOrderByAppointmentNumberAsc(event.sessionId());
        for (UUID userId : new HashSet<>(event.affectedPatientUserIds())) {
            if (userId == null) continue;
            bookings.stream().filter(a -> userId.equals(a.getPatient().getUser().getId()))
                    .filter(a -> cancelled ? a.getStatus() == AppointmentStatus.CANCELLED
                            : Set.of(AppointmentStatus.BOOKED, AppointmentStatus.ARRIVED, AppointmentStatus.IN_CONSULTATION).contains(a.getStatus()))
                    .max(Comparator.comparingInt(Appointment::getAppointmentNumber))
                    .ifPresent(a -> create(userId, a,
                            delayed ? NotificationType.SESSION_DELAYED : NotificationType.SESSION_CANCELLED,
                            delayed ? "Your session time has changed" : "Your session was cancelled",
                            delayed ? "The session delay is now " + event.delayMinutes() + " minutes. Check your updated appointment time."
                                    : "Please check your appointments or contact the channelling desk."));
        }
    }

    private void create(UUID userId, Appointment appointment, NotificationType type, String title, String body) {
        UserAccount recipient = users.findById(userId).filter(u -> u.isActive() && u.getRole() == Role.CUSTOMER).orElse(null);
        if (recipient == null) return;
        AppNotification row = new AppNotification();
        row.setUser(recipient); row.setAppointment(appointment); row.setSession(appointment.getSession());
        row.setNotificationType(type); row.setTitle(title); row.setBody(body);
        row = notifications.saveAndFlush(row);
        events.publishEvent(new Stored(userId, row.getId(), "CREATED"));
    }

    private RealtimeModels.Notification toDto(AppNotification row) {
        return new RealtimeModels.Notification(row.getId(), row.getNotificationType(), row.getTitle(), row.getBody(), row.isRead(),
                row.getSession() == null ? null : row.getSession().getId(),
                row.getAppointment() == null ? null : row.getAppointment().getId(), row.getCreatedAt());
    }
}
