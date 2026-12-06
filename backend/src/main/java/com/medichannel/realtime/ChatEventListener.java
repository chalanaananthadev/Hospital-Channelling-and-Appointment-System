package com.medichannel.realtime;
import com.medichannel.event.*;
import com.medichannel.enums.SessionType;
import com.medichannel.repository.AppointmentRepository;
import org.slf4j.*;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.*;
import org.springframework.transaction.event.*;
import java.util.UUID;

/** Private chat delivery is separate from public session tracking and follows transaction commit. */
@Component
public class ChatEventListener {
    private static final Logger log=LoggerFactory.getLogger(ChatEventListener.class);
    private final SimpMessagingTemplate broker; private final AppointmentRepository appointments;
    public ChatEventListener(SimpMessagingTemplate broker,AppointmentRepository appointments) { this.broker=broker; this.appointments=appointments; }
    @TransactionalEventListener(phase=TransactionPhase.AFTER_COMMIT)
    public void saved(ChatService.Saved event) {
        deliver(event.patientId(),"/queue/chat."+event.message().appointmentId(),event.message());
        deliver(event.doctorId(),"/queue/chat."+event.message().appointmentId(),event.message());
    }
    @TransactionalEventListener(phase=TransactionPhase.AFTER_COMMIT)
    public void typing(ChatService.TypingSignal event) { deliver(event.recipient(),"/queue/chat-state."+event.state().appointmentId(),event.state()); }
    @TransactionalEventListener(phase=TransactionPhase.AFTER_COMMIT)
    @Transactional(propagation=Propagation.REQUIRES_NEW,readOnly=true)
    public void queue(QueueUpdatedEvent event) { refresh(event.sessionId(),event.appointmentId()); }
    @TransactionalEventListener(phase=TransactionPhase.AFTER_COMMIT)
    @Transactional(propagation=Propagation.REQUIRES_NEW,readOnly=true)
    public void session(SessionChangedEvent event) { refresh(event.sessionId(),null); }
    private void refresh(UUID sessionId,UUID appointmentId) {
        try {
            for(var a:appointments.findBySessionIdOrderByAppointmentNumberAsc(sessionId)) {
                if(a.getAppointmentType()!=SessionType.ONLINE || (appointmentId!=null && !a.getId().equals(appointmentId))) continue;
                var state=new RealtimeModels.ChatState(a.getId(),"REFRESH",null,false);
                deliver(a.getPatient().getUser().getId(),"/queue/chat-state."+a.getId(),state);
                deliver(a.getSession().getDoctor().getUser().getId(),"/queue/chat-state."+a.getId(),state);
            }
        } catch(RuntimeException ex) { log.warn("Chat state refresh failed; clients can recover using history"); }
    }
    private void deliver(UUID user,String destination,Object payload) {
        try { broker.convertAndSendToUser(user.toString(),destination,payload); }
        catch(RuntimeException ex) { log.warn("Private chat delivery failed; saved history remains available"); }
    }
}
