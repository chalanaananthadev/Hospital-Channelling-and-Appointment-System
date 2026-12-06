package com.medichannel.realtime;

import com.medichannel.event.QueueUpdatedEvent;
import com.medichannel.event.SessionChangedEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.*;
import java.util.UUID;

/** Member 4 queue/slot delivery only. Private alerts and chat are separate later blocks. */
@Component
public class RealtimeEventListener {
    private static final Logger log = LoggerFactory.getLogger(RealtimeEventListener.class);
    private final RealtimeService realtime;
    private final SimpMessagingTemplate broker;

    public RealtimeEventListener(RealtimeService realtime, SimpMessagingTemplate broker) {
        this.realtime = realtime;
        this.broker = broker;
    }

    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void queue(QueueUpdatedEvent event) { broadcast(event.sessionId()); }

    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void session(SessionChangedEvent event) { broadcast(event.sessionId()); }

    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void refresh(RealtimeSessionEvents.RefreshRequested event) { broadcast(event.sessionId()); }

    private void broadcast(UUID sessionId) {
        try {
            var update = realtime.snapshot(sessionId);
            broker.convertAndSend("/topic/sessions", update);
            broker.convertAndSend("/topic/session." + sessionId + ".queue", update);
            broker.convertAndSend("/topic/session." + sessionId + ".slots", update);
        } catch (RuntimeException ex) {
            // The business change already committed. A transport failure must not turn it into an HTTP failure.
            log.warn("Live session refresh failed for session {}; clients can reload the snapshot", sessionId);
        }
    }
}
