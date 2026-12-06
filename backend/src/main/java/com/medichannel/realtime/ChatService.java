package com.medichannel.realtime;

import com.medichannel.entity.*;
import com.medichannel.enums.*;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.*;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.Instant;
import java.util.*;

@Service
public class ChatService {
    public record Saved(UUID patientId, UUID doctorId, RealtimeModels.ChatMessage message) {}
    private final AppointmentRepository appointments;
    private final ConsultationRepository consultations;
    private final ChatMessageRepository messages;
    private final ChatAccessService access;
    private final ConsultationChatLock locks;
    private final ApplicationEventPublisher events;
    public ChatService(AppointmentRepository appointments, ConsultationRepository consultations,
            ChatMessageRepository messages, ChatAccessService access, ConsultationChatLock locks, ApplicationEventPublisher events) {
        this.appointments=appointments; this.consultations=consultations; this.messages=messages;
        this.access=access; this.locks=locks; this.events=events;
    }
    @Transactional(readOnly=true)
    public Appointment authorize(UUID id, UserAccount actor) { return access.authorize(id, actor); }
    @Transactional(readOnly=true)
    public RealtimeModels.ChatHistory history(UUID id, UserAccount actor, String cursor) {
        Appointment a=authorize(id,actor);
        Consultation c=consultations.findByAppointmentId(id).orElse(null);
        List<com.medichannel.entity.ChatMessage> rows=List.of();
        Instant before=null; UUID beforeId=null;
        if(cursor!=null) {
            try { String[] parts=cursor.split("~",-1); if(parts.length!=2) throw new IllegalArgumentException();
                before=Instant.parse(parts[0]); beforeId=UUID.fromString(parts[1]);
            } catch(RuntimeException ex) { throw new ApiException(HttpStatus.BAD_REQUEST,"Invalid history cursor"); }
        }
        if(c!=null) rows=cursor==null ? messages.latest(c.getId(),PageRequest.of(0,101))
                : messages.older(c.getId(),before,beforeId,PageRequest.of(0,101));
        boolean more=rows.size()>100;
        var selected=rows.stream().limit(100).toList();
        String next=more ? selected.getLast().getCreatedAt()+"~"+selected.getLast().getId() : null;
        var page=new ArrayList<>(selected.stream().map(m->dto(m,id,null)).toList()); Collections.reverse(page);
        return new RealtimeModels.ChatHistory(id,a.getSession().getId(),a.getAppointmentNumber(),
                a.getSession().getDoctor().getUser().getFullName(),a.getPatient().getUser().getFullName(),a.getStatus(),
                c==null || !canSend(a,c),page,more,next);
    }
    @Transactional
    public void send(UUID id, UserAccount actor, RealtimeModels.SendChat request) {
        locks.appointment(id);
        Appointment a=authorize(id,actor); Consultation c=active(a);
        if(request==null || request.body()==null || request.body().isBlank() || request.body().length()>1000)
            throw new ApiException(HttpStatus.BAD_REQUEST,"Message must contain 1 to 1000 characters");
        try { UUID.fromString(request.clientId()); } catch(RuntimeException ex) {
            throw new ApiException(HttpStatus.BAD_REQUEST,"Invalid message reference");
        }
        var m=new com.medichannel.entity.ChatMessage(); m.setConsultation(c); m.setSender(actor); m.setBody(request.body().trim());
        m=messages.saveAndFlush(m); // Existing AES-GCM converter encrypts body at persistence.
        events.publishEvent(new Saved(a.getPatient().getUser().getId(),a.getSession().getDoctor().getUser().getId(),dto(m,id,request.clientId())));
    }
    @Transactional
    public RealtimeModels.ChatState typing(UUID id, UserAccount actor, boolean typing) {
        locks.appointment(id); Appointment a=authorize(id,actor); active(a);
        var state=new RealtimeModels.ChatState(id,"TYPING",actor.getId(),typing);
        UUID recipient=actor.getId().equals(a.getPatient().getUser().getId()) ? a.getSession().getDoctor().getUser().getId() : a.getPatient().getUser().getId();
        events.publishEvent(new TypingSignal(recipient,state)); return state;
    }
    public record TypingSignal(UUID recipient, RealtimeModels.ChatState state) {}
    private Consultation active(Appointment a) {
        Consultation c=consultations.findByAppointmentId(a.getId()).orElseThrow(()->new ApiException(HttpStatus.CONFLICT,"The doctor has not started this consultation"));
        if(!canSend(a,c)) throw new ApiException(HttpStatus.CONFLICT,"This consultation is not open for messages"); return c;
    }
    private boolean canSend(Appointment a,Consultation c) {
        return !c.isReadOnly() && c.getEndedAt()==null && a.getStatus()==AppointmentStatus.IN_CONSULTATION
                && a.getSession().getStatus()==SessionStatus.IN_PROGRESS;
    }
    private RealtimeModels.ChatMessage dto(com.medichannel.entity.ChatMessage m,UUID id,String clientId) {
        return new RealtimeModels.ChatMessage(m.getId(),id,m.getSender().getId(),m.getSender().getFullName(),m.getBody(),m.getCreatedAt(),clientId);
    }
}
