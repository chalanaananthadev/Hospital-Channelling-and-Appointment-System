package com.medichannel.realtime;

import com.medichannel.event.*;
import org.slf4j.*;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.*;

/** Separate from public session broadcasts: private data never goes onto /topic. */
@Component
public class NotificationEventListener {
    private static final Logger log = LoggerFactory.getLogger(NotificationEventListener.class);
    private final NotificationService notifications;
    private final SimpMessagingTemplate broker;
    public NotificationEventListener(NotificationService notifications, SimpMessagingTemplate broker) {
        this.notifications = notifications; this.broker = broker;
    }
    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void queue(QueueUpdatedEvent event) {
        try { notifications.createQueueNotifications(event); }
        catch (RuntimeException ex) { log.warn("Unable to store notifications after a committed queue change"); }
    }
    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void session(SessionChangedEvent event) {
        try { notifications.createSessionNotifications(event); }
        catch (RuntimeException ex) { log.warn("Unable to store notifications after a committed session change"); }
    }
    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void stored(NotificationService.Stored event) {
        try {
            broker.convertAndSendToUser(event.userId().toString(), "/queue/notifications",
                    new RealtimeModels.NotificationChange(event.notificationId(), event.kind()));
        } catch (RuntimeException ex) { log.warn("Private notification signal failed; saved notifications remain available by REST"); }
    }
}
