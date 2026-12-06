package com.medichannel.realtime;

import com.medichannel.repository.*;
import com.medichannel.exception.ApiException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.*;
import java.util.UUID;

/** Member 4 integration: all chat/lifecycle writers lock session then appointment before reading state. */
@Component
@Transactional(propagation = Propagation.MANDATORY)
public class ConsultationChatLock {
    private final ChannelSessionRepository sessions;
    private final AppointmentRepository appointments;
    public ConsultationChatLock(ChannelSessionRepository sessions, AppointmentRepository appointments) {
        this.sessions = sessions; this.appointments = appointments;
    }
    public void session(UUID id) {
        sessions.findByIdForUpdate(id).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Session not found"));
    }
    public void appointment(UUID id) {
        appointment(id, null);
    }
    public void appointment(UUID id, UUID expectedSessionId) {
        UUID sessionId = appointments.findSessionIdById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Appointment not found"));
        // Reject a mismatched URL before acquiring another session's lock.
        if (expectedSessionId != null && !expectedSessionId.equals(sessionId))
            throw new ApiException(HttpStatus.BAD_REQUEST, "Appointment does not belong to this session");
        session(sessionId);
        appointments.findByIdForUpdate(id).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Appointment not found"));
    }
}
