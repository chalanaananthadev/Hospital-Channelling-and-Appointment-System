package com.medichannel.realtime;

import com.medichannel.entity.*;
import com.medichannel.enums.*;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.*;
import java.time.*;
import java.util.*;

/** Member 4 read models. Integration contract: docs/member4-realtime-proposal/integration-guide.md. */
@Service
public class RealtimeService {
    private final ChannelSessionRepository sessions;
    private final AppointmentRepository appointments;

    public RealtimeService(ChannelSessionRepository sessions, AppointmentRepository appointments) {
        this.sessions = sessions;
        this.appointments = appointments;
    }

    // A listener runs after the business commit; use a fresh read transaction.
    @Transactional(readOnly = true, propagation = Propagation.REQUIRES_NEW)
    public RealtimeModels.SessionUpdate snapshot(UUID sessionId) {
        ChannelSession session = sessions.findById(sessionId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Session not found"));
        return snapshotOf(session);
    }

    @Transactional(readOnly = true)
    public List<RealtimeModels.MonitorSession> monitor(LocalDate date) {
        return sessions.findBySessionDateGreaterThanEqualOrderBySessionDateAscStartTimeAsc(date).stream()
                .filter(session -> session.getSessionDate().equals(date))
                .map(session -> {
                    long waiting = closed(session) ? 0 : appointments.findBySessionIdOrderByAppointmentNumberAsc(session.getId()).stream()
                            .filter(a -> a.getStatus() == (session.getSessionType() == SessionType.PHYSICAL
                                    ? AppointmentStatus.ARRIVED : AppointmentStatus.BOOKED)).count();
                    var update = snapshotOf(session);
                    return new RealtimeModels.MonitorSession(session.getId(), session.getDoctor().getUser().getFullName(),
                            session.getDoctor().getSpecialisation().getName(), session.getSessionDate(), session.getStartTime(),
                            session.getSessionType(), session.getRoom() == null ? "Online" : session.getRoom().getName(),
                            update.nowServing(), waiting, update.numbersLeft(), session.getDelayMinutes(), session.getStatus());
                }).toList();
    }

    private RealtimeModels.SessionUpdate snapshotOf(ChannelSession session) {
        // Match the existing booking rule: cancelled appointment numbers are never reused.
        int left = closed(session) ? 0
                : Math.max(0, session.getMaxPatients() - appointments.findMaxNumberBySessionId(session.getId()));
        Integer serving = session.getNowServing();
        if (serving != null && serving <= 0) serving = null;
        return new RealtimeModels.SessionUpdate(session.getId(), serving, left,
                session.getDelayMinutes(), session.getStatus(), Instant.now());
    }

    private boolean closed(ChannelSession session) {
        return session.getStatus() == SessionStatus.CANCELLED || session.getStatus() == SessionStatus.COMPLETED;
    }
}
