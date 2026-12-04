package com.medichannel.realtime;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import java.util.Objects;
import java.util.UUID;

/** Shared integration point for new reception/manager features; never publish JPA entities to STOMP. */
@Service
public class RealtimeSessionEvents {
    public record RefreshRequested(UUID sessionId) {}
    private final ApplicationEventPublisher events;

    public RealtimeSessionEvents(ApplicationEventPublisher events) { this.events = events; }

    /** Call inside the business transaction after saving; rollback automatically suppresses delivery. */
    @Transactional(propagation = Propagation.MANDATORY)
    public void refreshAfterCommit(UUID sessionId) {
        events.publishEvent(new RefreshRequested(Objects.requireNonNull(sessionId)));
    }
}
