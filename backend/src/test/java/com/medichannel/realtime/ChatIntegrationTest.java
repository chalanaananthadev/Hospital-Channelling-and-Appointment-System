package com.medichannel.realtime;

import com.medichannel.entity.*;
import com.medichannel.enums.*;
import com.medichannel.enums.Role;
import com.medichannel.event.*;
import com.medichannel.dto.consultation.ConsultationUpsertRequest;
import com.medichannel.exception.*;
import com.medichannel.repository.*;
import com.medichannel.security.*;
import com.medichannel.service.*;
import org.junit.jupiter.api.*;
import org.springframework.context.annotation.*;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.messaging.*;
import org.springframework.messaging.simp.*;
import org.springframework.messaging.support.*;
import org.springframework.mock.web.MockServletContext;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.test.web.servlet.*;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.*;
import org.springframework.transaction.annotation.*;
import org.springframework.transaction.support.TransactionTemplate;
import org.springframework.web.context.support.AnnotationConfigWebApplicationContext;
import org.springframework.web.servlet.config.annotation.EnableWebMvc;
import java.math.BigDecimal;
import java.time.*;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.authentication;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;

/** Real Spring transactions/MVC/security around deterministic repositories; PostgreSQL locking is checked live. */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ChatIntegrationTest {
    AnnotationConfigWebApplicationContext context; Data d; ChatService chat; TransactionTemplate tx; MockMvc mvc;
    @BeforeAll void start() {
        context=new AnnotationConfigWebApplicationContext(); context.setServletContext(new MockServletContext());
        context.register(Wiring.class); context.refresh(); d=context.getBean(Data.class); chat=context.getBean(ChatService.class);
        tx=new TransactionTemplate(context.getBean(PlatformTransactionManager.class));
        mvc=MockMvcBuilders.webAppContextSetup(context).apply(springSecurity()).build();
    }
    @AfterAll void stop(){context.close();}
    @BeforeEach void reset(){d.reset();}
    RealtimeModels.SendChat request(String body){return new RealtimeModels.SendChat(body,UUID.randomUUID().toString());}
    void send(){chat.send(d.a.getId(),d.patient,request("Hello doctor"));}
    @Test void messageSavesThenDeliversOnlyToBothParticipants() {
        send(); assertEquals(1,d.rows.size()); assertEquals(2,d.frames.size());
        assertTrue(d.frames.stream().allMatch(m->m.getPayload() instanceof RealtimeModels.ChatMessage));
        assertEquals(List.of("session","appointment"),d.locks);
        var payload=(RealtimeModels.ChatMessage)d.frames.getFirst().getPayload();
        assertEquals(d.patient.getId(),payload.senderId()); assertEquals("Hello doctor",payload.body());
        assertNotNull(payload.clientId());
    }
    @Test void doctorCanReply(){chat.send(d.a.getId(),d.doctorUser,request("Hello patient"));assertEquals(1,d.rows.size());}
    @Test void blankAndOversizedMessagesAreRejected(){
        for(String body:List.of(" ","x".repeat(1001))) assertThrows(ApiException.class,()->chat.send(d.a.getId(),d.patient,request(body)));
        assertTrue(d.rows.isEmpty()); assertTrue(d.frames.isEmpty());
    }
    @Test void acceptsMaximumLengthAndRejectsInvalidReference(){
        chat.send(d.a.getId(),d.patient,request("x".repeat(1000)));assertEquals(1000,d.rows.getFirst().getBody().length());
        assertThrows(ApiException.class,()->chat.send(d.a.getId(),d.patient,new RealtimeModels.SendChat("hello","bad")));
    }
    @Test void beforeStartAndMissingConsultationStayLocked(){
        d.a.setStatus(AppointmentStatus.BOOKED); assertTrue(chat.history(d.a.getId(),d.patient,null).readOnly());
        assertThrows(ApiException.class,this::send); d.a.setStatus(AppointmentStatus.IN_CONSULTATION);d.consultation=null;
        assertThrows(ApiException.class,this::send); assertTrue(chat.history(d.a.getId(),d.patient,null).messages().isEmpty());
    }
    @Test void unrelatedUsersAndStaffCannotReadOrSend(){
        for(Role role:List.of(Role.CUSTOMER,Role.DOCTOR,Role.ADMIN,Role.MANAGER)) {
            var actor=d.user(role,"Other");
            assertThrows(org.springframework.security.access.AccessDeniedException.class,()->chat.history(d.a.getId(),actor,null));
            assertThrows(org.springframework.security.access.AccessDeniedException.class,()->chat.send(d.a.getId(),actor,request("private")));
        }
    }
    @Test void physicalAppointmentsCannotUseChat(){d.a.setAppointmentType(SessionType.PHYSICAL);assertThrows(ApiException.class,this::send);}
    @Test void bothExistingCompletionPathsCloseSendingAndPreserveHistory(){
        send(); context.getBean(DoctorWorkspaceService.class).markCompleted(d.doctorUser.getId(),d.session.getId(),d.a.getId());
        assertThrows(ApiException.class,this::send); assertTrue(chat.history(d.a.getId(),d.patient,null).readOnly());
        assertEquals(1,chat.history(d.a.getId(),d.patient,null).messages().size()); assertTrue(d.consultation.isReadOnly());
        d.reset(); send();
        context.getBean(ConsultationService.class).endConsultation(d.a.getId(),new ConsultationUpsertRequest("Test diagnosis",null,null),d.doctorUser);
        assertThrows(ApiException.class,this::send); assertEquals(AppointmentStatus.COMPLETED,d.a.getStatus());
        assertTrue(chat.history(d.a.getId(),d.patient,null).readOnly()); assertNotNull(d.consultation.getEndedAt());
    }
    @Test void clinicalEndingStillRequiresDiagnosis(){
        assertThrows(ApiException.class,()->context.getBean(ConsultationService.class).endConsultation(d.a.getId(),null,d.doctorUser));
        assertFalse(d.consultation.isReadOnly());
    }
    @Test void noShowDisablesSending(){context.getBean(DoctorWorkspaceService.class).markNoShow(d.doctorUser.getId(),d.session.getId(),d.a.getId());assertThrows(ApiException.class,this::send);}
    @Test void sessionCancellationPreservesNoShowHistoryAndRejectsFurtherSendingAndTyping(){
        send();
        context.getBean(DoctorWorkspaceService.class).markNoShow(d.doctorUser.getId(),d.session.getId(),d.a.getId());
        context.getBean(ChannelSessionService.class).cancelSession(d.session.getId(),d.doctorUser,"127.0.0.1");
        assertEquals(AppointmentStatus.NO_SHOW,d.a.getStatus());
        assertEquals(1,chat.history(d.a.getId(),d.patient,null).messages().size());
        assertTrue(chat.history(d.a.getId(),d.patient,null).readOnly());
        assertThrows(ApiException.class,this::send);
        assertThrows(ApiException.class,()->chat.typing(d.a.getId(),d.patient,true));
    }
    @Test void endedSessionAndReadOnlyConsultationRejectWrites(){
        d.session.setStatus(SessionStatus.COMPLETED); assertThrows(ApiException.class,this::send);
        d.session.setStatus(SessionStatus.IN_PROGRESS);d.consultation.setReadOnly(true);assertThrows(ApiException.class,this::send);
        d.consultation.setReadOnly(false);d.consultation.setEndedAt(Instant.now());assertThrows(ApiException.class,this::send);
    }
    @Test void typingTargetsOnlyOtherParticipantAndChecksLifecycle(){
        chat.typing(d.a.getId(),d.patient,true); assertEquals(1,d.frames.size());
        assertEquals("/user/"+d.doctorUser.getId()+"/queue/chat-state."+d.a.getId(),SimpMessageHeaderAccessor.getDestination(d.frames.getFirst().getHeaders()));
        d.consultation.setReadOnly(true);assertThrows(ApiException.class,()->chat.typing(d.a.getId(),d.patient,true));
    }
    @Test void rollbackDoesNotDeliverAndTransportFailureDoesNotUndoSavedMessage(){
        tx.executeWithoutResult(s->{send();s.setRollbackOnly();});assertTrue(d.frames.isEmpty());
        d.reset();d.failPatientDelivery=true;send();assertEquals(1,d.rows.size());assertEquals(1,d.frames.size());
        assertEquals("/user/"+d.doctorUser.getId()+"/queue/chat."+d.a.getId(),SimpMessageHeaderAccessor.getDestination(d.frames.getFirst().getHeaders()));
    }
    @Test void saveFailureDoesNotDeliver(){d.failSave=true;assertThrows(IllegalStateException.class,this::send);assertTrue(d.frames.isEmpty());}
    @Test void stableCursorDoesNotSkipMessagesSharingTimestamp(){
        for(int i=1;i<=105;i++){var m=d.message("row "+i);m.setId(UUID.fromString(String.format("00000000-0000-0000-0000-%012d",i)));d.rows.add(m);}
        var first=chat.history(d.a.getId(),d.patient,null);assertEquals(100,first.messages().size());assertTrue(first.hasMore());
        var second=chat.history(d.a.getId(),d.patient,first.nextCursor());assertEquals(5,second.messages().size());assertFalse(second.hasMore());
        var ids=new HashSet<UUID>();first.messages().forEach(m->ids.add(m.id()));second.messages().forEach(m->ids.add(m.id()));assertEquals(105,ids.size());
        assertThrows(ApiException.class,()->chat.history(d.a.getId(),d.patient,"invalid"));
    }
    @Test void historyEndpointIsOwnedNoStoreAndRequiresEligibleLogin() throws Exception {
        send(); mvc.perform(get("/api/realtime/chat/"+d.a.getId()).with(as(d.patient))).andExpect(status().isOk())
                .andExpect(header().string("Cache-Control","no-store")).andExpect(jsonPath("$.messages[0].createdAt").isString());
        mvc.perform(get("/api/realtime/chat/"+d.a.getId()).with(as(d.user(Role.ADMIN,"Admin")))).andExpect(status().isForbidden());
        d.patient.setMustChangePassword(true);mvc.perform(get("/api/realtime/chat/"+d.a.getId()).with(as(d.patient))).andExpect(status().isForbidden());
        mvc.perform(get("/api/realtime/chat/"+d.a.getId())).andExpect(status().isForbidden());
    }
    @Test void lifecycleSignalIncludesExplicitNullSender() throws Exception {
        tx.executeWithoutResult(s->context.publishEvent(new QueueUpdatedEvent(d.session.getId(),QueueUpdatedEvent.ActionType.PATIENT_COMPLETED,
                SessionStatus.IN_PROGRESS,SessionType.ONLINE,1,d.a.getId(),AppointmentStatus.COMPLETED,d.patient.getId(),null)));
        assertEquals(2,d.frames.size());
        var mapper=new com.fasterxml.jackson.databind.ObjectMapper().setSerializationInclusion(com.fasterxml.jackson.annotation.JsonInclude.Include.NON_NULL);
        assertTrue(mapper.readTree(mapper.writeValueAsString(d.frames.getFirst().getPayload())).has("senderId"));
    }
    @Test void lockBridgeRequiresTransaction(){assertThrows(IllegalTransactionStateException.class,()->context.getBean(ConsultationChatLock.class).appointment(d.a.getId()));}
    @Test void mismatchedSessionDoesNotAcquireAnotherSessionsLock(){
        assertThrows(ApiException.class,()->tx.executeWithoutResult(s->context.getBean(ConsultationChatLock.class).appointment(d.a.getId(),UUID.randomUUID())));
        assertTrue(d.locks.isEmpty());
    }
    private org.springframework.test.web.servlet.request.RequestPostProcessor as(UserAccount u){var a=new AuthenticatedUser(u);return authentication(new UsernamePasswordAuthenticationToken(a,null,a.getAuthorities()));}

    @Configuration @EnableWebMvc @EnableWebSecurity @EnableTransactionManagement
    static class Wiring {
        @Bean Data data(){return new Data();}
        @Bean PlatformTransactionManager transactionManager(){return new SessionRealtimeIntegrationTest.MemoryTransactions(){
            // The fake has no physical resource to mark rollback-only; outer failures still roll back normally.
            @Override protected void doSetRollbackOnly(org.springframework.transaction.support.DefaultTransactionStatus status) {}
        };}
        @Bean ConsultationChatLock locks(Data d){return new ConsultationChatLock(d.sessions(),d.appointments());}
        @Bean ChatAccessService access(Data d){return new ChatAccessService(d.appointments());}
        @Bean ChatService chat(Data d,ChatAccessService a,ConsultationChatLock l,ApplicationEventPublisher e){return new ChatService(d.appointments(),d.consultations(),d.messages(),a,l,e);}
        @Bean ChatEventListener listener(Data d){var channel=new ExecutorSubscribableChannel();channel.subscribe(m->{
            if(d.failPatientDelivery && SimpMessageHeaderAccessor.getDestination(m.getHeaders()).startsWith("/user/"+d.patient.getId())) throw new IllegalStateException("test delivery failure");d.frames.add(m);
        });return new ChatEventListener(new SimpMessagingTemplate(channel),d.appointments());}
        @Bean ChatController controller(ChatService c){return new ChatController(c);}
        @Bean GlobalExceptionHandler errors(){return new GlobalExceptionHandler();}
        @Bean AuditService audit(){return new AuditService(SessionRealtimeIntegrationTest.Data.proxy(AuditLogRepository.class,(n,a)->a[0]));}
        @Bean ConsultationService clinical(Data d,AuditService a,ApplicationEventPublisher e,ConsultationChatLock l){return new ConsultationService(d.consultations(),d.appointments(),new MedicalPrivacyGuard(),a,e,l);}
        @Bean DoctorWorkspaceService workspace(Data d,ApplicationEventPublisher e,ConsultationChatLock l){return new DoctorWorkspaceService(null,d.sessions(),d.appointments(),d.consultations(),e,l);}
        @Bean ChannelSessionService sessions(Data d,AuditService a,ApplicationEventPublisher e,ConsultationChatLock l){return new ChannelSessionService(d.sessions(),null,null,d.appointments(),a,e,l);}
        @Bean SecurityFilterChain security(HttpSecurity http)throws Exception{return http.csrf(c->c.disable()).authorizeHttpRequests(a->a.anyRequest().authenticated()).build();}
    }
    static class Data {
        UserAccount patient,doctorUser;Appointment a;ChannelSession session;Consultation consultation;
        List<com.medichannel.entity.ChatMessage> rows=new ArrayList<>();List<Message<?>> frames=new ArrayList<>();List<String> locks=new ArrayList<>();boolean failSave,failPatientDelivery;
        UserAccount user(Role role,String name){var u=new UserAccount();u.setId(UUID.randomUUID());u.setRole(role);u.setFullName(name);u.setActive(true);return u;}
        void reset(){
            rows.clear();frames.clear();locks.clear();failSave=false;failPatientDelivery=false;
            patient=user(Role.CUSTOMER,"Test patient");doctorUser=user(Role.DOCTOR,"Test doctor");
            var p=new Patient();p.setId(UUID.randomUUID());p.setUser(patient);
            var specialty=new Specialisation();specialty.setName("General");
            var doctor=new Doctor();doctor.setId(UUID.randomUUID());doctor.setUser(doctorUser);doctor.setSpecialisation(specialty);
            session=new ChannelSession();session.setId(UUID.randomUUID());session.setDoctor(doctor);session.setStatus(SessionStatus.IN_PROGRESS);
            session.setSessionType(SessionType.ONLINE);session.setSessionDate(LocalDate.now());session.setStartTime(LocalTime.of(9,0));session.setMaxPatients(10);session.setMinutesPerPatient(10);session.setFee(BigDecimal.TEN);
            a=new Appointment();a.setId(UUID.randomUUID());a.setPatient(p);a.setSession(session);a.setAppointmentType(SessionType.ONLINE);
            a.setStatus(AppointmentStatus.IN_CONSULTATION);a.setAppointmentNumber(1);a.setBookingReference("TEST");
            consultation=new Consultation();consultation.setId(UUID.randomUUID());consultation.setAppointment(a);consultation.setDoctor(doctor);consultation.setStartedAt(Instant.now());
        }
        com.medichannel.entity.ChatMessage message(String body){var m=new com.medichannel.entity.ChatMessage();m.setId(UUID.randomUUID());m.setConsultation(consultation);m.setSender(patient);m.setBody(body);m.setCreatedAt(Instant.parse("2026-12-04T12:00:00Z"));return m;}
        AppointmentRepository appointments(){return SessionRealtimeIntegrationTest.Data.proxy(AppointmentRepository.class,(n,args)->switch(n){
            case "findSessionIdById"->Optional.of(session.getId());
            case "findByIdForUpdate"->{locks.add("appointment");yield Optional.of(a);}
            case "findWithDetailsById"->Optional.of(a);
            case "findQueueBySessionId","findBySessionIdOrderByAppointmentNumberAsc"->List.of(a);
            case "countActiveBySessionId"->a.getStatus()==AppointmentStatus.CANCELLED?0L:1L;
            case "save"->args[0];default->throw new UnsupportedOperationException(n);
        });}
        ChannelSessionRepository sessions(){return SessionRealtimeIntegrationTest.Data.proxy(ChannelSessionRepository.class,(n,args)->switch(n){
            case "findByIdForUpdate"->{locks.add("session");yield Optional.of(session);}
            case "findWithDetailsById"->Optional.of(session);case "save"->args[0];default->throw new UnsupportedOperationException(n);
        });}
        ConsultationRepository consultations(){return SessionRealtimeIntegrationTest.Data.proxy(ConsultationRepository.class,(n,args)->switch(n){
            case "findByAppointmentId"->Optional.ofNullable(consultation);case "findByAppointmentIdIn"->consultation==null?List.of():List.of(consultation);
            case "save"->{consultation=(Consultation)args[0];yield consultation;}default->throw new UnsupportedOperationException(n);
        });}
        ChatMessageRepository messages(){return SessionRealtimeIntegrationTest.Data.proxy(ChatMessageRepository.class,(n,args)->switch(n){
            case "saveAndFlush"->{if(failSave)throw new IllegalStateException("test save failure");var m=(com.medichannel.entity.ChatMessage)args[0];m.setId(UUID.randomUUID());m.setCreatedAt(Instant.now());rows.add(m);yield m;}
            case "latest","older"->rows.stream().filter(m->n.equals("latest") || m.getCreatedAt().isBefore((Instant)args[1]) || (m.getCreatedAt().equals(args[1]) && m.getId().toString().compareTo(args[2].toString())<0))
                    .sorted(Comparator.comparing(com.medichannel.entity.ChatMessage::getCreatedAt).thenComparing(m->m.getId().toString()).reversed()).limit(101).toList();
            default->throw new UnsupportedOperationException(n);
        });}
    }
}
