package com.medichannel.realtime;

import com.medichannel.entity.*;
import com.medichannel.enums.*;
import com.medichannel.event.*;
import com.medichannel.repository.*;
import com.medichannel.security.JwtService;
import com.medichannel.security.HmacSha256Hasher;
import com.medichannel.dto.reception.RecordPaymentRequest;
import com.medichannel.service.AppointmentService;
import com.medichannel.service.ReceptionService;
import com.medichannel.exception.GlobalExceptionHandler;
import org.junit.jupiter.api.*;
import org.springframework.context.annotation.*;
import org.springframework.messaging.Message;
import org.springframework.messaging.simp.*;
import org.springframework.messaging.support.ExecutorSubscribableChannel;
import org.springframework.mock.web.MockServletContext;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.*;
import org.springframework.transaction.annotation.EnableTransactionManagement;
import org.springframework.transaction.support.*;
import org.springframework.web.context.support.AnnotationConfigWebApplicationContext;
import org.springframework.web.servlet.config.annotation.EnableWebMvc;
import java.lang.reflect.Proxy;
import java.time.*;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;

/** Real Spring events, transaction synchronization, method security and MVC; in-memory repositories. */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class SessionRealtimeIntegrationTest {
    private AnnotationConfigWebApplicationContext context;
    private Data data;
    private TransactionTemplate transaction;
    private MockMvc mvc;

    @BeforeAll void start() {
        context = new AnnotationConfigWebApplicationContext();
        context.setServletContext(new MockServletContext()); context.register(Wiring.class); context.refresh();
        data = context.getBean(Data.class);
        transaction = new TransactionTemplate(context.getBean(PlatformTransactionManager.class));
        mvc = MockMvcBuilders.webAppContextSetup(context).apply(springSecurity()).build();
    }
    @AfterAll void close() { context.close(); }
    @BeforeEach void reset() { data.reset(); }

    @Test void snapshotMatchesIssuedNumberRuleAndContainsOnlyPublicFields() throws Exception {
        mvc.perform(get("/api/public/realtime/sessions/" + data.id))
                .andExpect(status().isOk()).andExpect(header().string("Cache-Control", "no-store"))
                .andExpect(jsonPath("$.sessionId").value(data.id.toString()))
                .andExpect(jsonPath("$.nowServing").value(4))
                .andExpect(jsonPath("$.numbersLeft").value(12))
                .andExpect(jsonPath("$.timestamp").isString())
                .andExpect(jsonPath("$.length()").value(6))
                .andExpect(jsonPath("$.patientName").doesNotExist())
                .andExpect(jsonPath("$.bookingReference").doesNotExist());
    }
    @Test void cancellationDoesNotRecycleIssuedNumbers() {
        data.queue.get(0).setStatus(AppointmentStatus.CANCELLED);
        assertEquals(12, context.getBean(RealtimeService.class).snapshot(data.id).numbersLeft());
    }
    @Test void nullServingRemainsExplicitEvenWithGlobalNonNullSerialization() throws Exception {
        var mapper = new com.fasterxml.jackson.databind.ObjectMapper().findAndRegisterModules()
                .setSerializationInclusion(com.fasterxml.jackson.annotation.JsonInclude.Include.NON_NULL);
        data.session.setNowServing(null);
        var node = mapper.readTree(mapper.writeValueAsString(context.getBean(RealtimeService.class).snapshot(data.id)));
        assertTrue(node.has("nowServing")); assertTrue(node.get("nowServing").isNull());
        assertEquals(6, node.size());
    }
    @Test void completedAndCancelledSessionsHaveNoAvailableNumbers() {
        for (var status : List.of(SessionStatus.COMPLETED, SessionStatus.CANCELLED)) {
            data.session.setStatus(status);
            assertEquals(0, context.getBean(RealtimeService.class).snapshot(data.id).numbersLeft());
            assertEquals(0, context.getBean(RealtimeService.class).monitor(data.day).getFirst().waiting());
        }
    }
    @Test void remainingNumbersCannotBecomeNegativeAndZeroServingIsNormalized() {
        data.highest = 30; data.session.setNowServing(0);
        var value = context.getBean(RealtimeService.class).snapshot(data.id);
        assertEquals(0, value.numbersLeft()); assertNull(value.nowServing());
    }
    @Test void unknownSessionReturns404() throws Exception {
        mvc.perform(get("/api/public/realtime/sessions/" + UUID.randomUUID())).andExpect(status().isNotFound());
    }
    @Test void managerMonitorRequiresManagerRoleAndContainsNoClinicalDetails() throws Exception {
        for (String forbiddenRole : List.of("CUSTOMER", "DOCTOR", "ADMIN")) {
            mvc.perform(get("/api/manager/realtime/sessions").param("date", data.day.toString())
                    .with(user("user").roles(forbiddenRole))).andExpect(status().isForbidden());
        }
        mvc.perform(get("/api/manager/realtime/sessions").param("date", data.day.toString())
                .with(user("staff").roles("MANAGER")))
                .andExpect(status().isOk()).andExpect(header().string("Cache-Control", "no-store"))
                .andExpect(jsonPath("$[0].doctorName").value("Demo doctor"))
                .andExpect(jsonPath("$[0].waiting").value(2))
                .andExpect(jsonPath("$[0].patientName").doesNotExist())
                .andExpect(jsonPath("$[0].diagnosis").doesNotExist());
    }
    @Test void physicalWaitingCountsArrivalsAndMonitorUsesSelectedDateOnly() {
        data.session.setSessionType(SessionType.PHYSICAL);
        var rows = context.getBean(RealtimeService.class).monitor(data.day);
        assertEquals(1, rows.size()); assertEquals(1, rows.getFirst().waiting());
        assertTrue(context.getBean(RealtimeService.class).monitor(data.day.plusDays(1)).isEmpty());
    }
    @Test void existingQueueAndSessionEventsBroadcastOnlyAfterCommit() {
        List<Object> events = List.of(
                new QueueUpdatedEvent(data.id, QueueUpdatedEvent.ActionType.PATIENT_CALLED,
                        SessionStatus.IN_PROGRESS, SessionType.ONLINE, 4, UUID.randomUUID(),
                        AppointmentStatus.IN_CONSULTATION, UUID.randomUUID(), UUID.randomUUID()),
                new SessionChangedEvent(data.id, SessionChangedEvent.ChangeType.UPDATED,
                        SessionStatus.OPEN, 0, 999, List.of()));
        for (Object event : events) {
            data.messages.clear();
            transaction.executeWithoutResult(status -> {
                context.publishEvent(event);
                assertTrue(data.messages.isEmpty(), "No update is sent before the business commit");
            });
            assertPublicBroadcast();
        }
    }
    @Test void member5HelperRequiresTransactionAndBroadcastsFreshStateAfterCommit() {
        var events = context.getBean(RealtimeSessionEvents.class);
        assertThrows(IllegalTransactionStateException.class, () -> events.refreshAfterCommit(data.id));
        transaction.executeWithoutResult(status -> {
            events.refreshAfterCommit(data.id);
            data.highest = 10;
            assertTrue(data.messages.isEmpty());
        });
        assertPublicBroadcast();
        assertEquals(10, ((RealtimeModels.SessionUpdate) data.messages.getFirst().getPayload()).numbersLeft());
    }
    @Test void rollbackAndEventsOutsideTransactionsDoNotBroadcast() {
        var event = new RealtimeSessionEvents.RefreshRequested(data.id);
        context.publishEvent(event); assertTrue(data.messages.isEmpty());
        transaction.executeWithoutResult(status -> {
            context.getBean(RealtimeSessionEvents.class).refreshAfterCommit(data.id);
            status.setRollbackOnly();
        });
        assertTrue(data.messages.isEmpty());
    }
    @Test void broadcastFailureDoesNotFailAnAlreadyCommittedBusinessChange() {
        assertDoesNotThrow(() -> transaction.executeWithoutResult(status ->
                context.getBean(RealtimeSessionEvents.class).refreshAfterCommit(UUID.randomUUID())));
        assertTrue(data.messages.isEmpty());
    }
    @Test void receptionArrivalBroadcastsTheCommittedReadyQueue() {
        data.session.setSessionType(SessionType.PHYSICAL);
        transaction.executeWithoutResult(status -> {
            context.getBean(ReceptionService.class).markArrived(data.queue.getFirst().getId());
            assertTrue(data.messages.isEmpty(), "Reception must not broadcast before commit");
        });
        assertPublicBroadcast();
        assertEquals(2, context.getBean(RealtimeService.class).monitor(data.day).getFirst().waiting());
    }
    @Test void receptionPaymentBroadcastsAfterCommitAndNotOnRollback() {
        var reception = context.getBean(ReceptionService.class);
        var request = new RecordPaymentRequest(PaymentStatus.PAID, PaymentMethod.CASH);
        transaction.executeWithoutResult(status -> {
            reception.recordPayment(data.queue.getFirst().getId(), request);
            assertTrue(data.messages.isEmpty());
            status.setRollbackOnly();
        });
        assertTrue(data.messages.isEmpty(), "Rolled-back payments must not broadcast");
        transaction.executeWithoutResult(status -> {
            reception.recordPayment(data.queue.getFirst().getId(), request);
            assertTrue(data.messages.isEmpty());
        });
        assertPublicBroadcast();
    }
    private void assertPublicBroadcast() {
        assertEquals(3, data.messages.size());
        assertEquals(Set.of("/topic/sessions", "/topic/session." + data.id + ".queue",
                "/topic/session." + data.id + ".slots"), new HashSet<>(data.messages.stream()
                .map(message -> SimpMessageHeaderAccessor.getDestination(message.getHeaders())).toList()));
        for (var message : data.messages) {
            assertInstanceOf(RealtimeModels.SessionUpdate.class, message.getPayload());
            assertEquals(data.id, ((RealtimeModels.SessionUpdate) message.getPayload()).sessionId());
        }
    }

    @Configuration @EnableWebMvc @EnableWebSecurity @EnableMethodSecurity @EnableTransactionManagement
    static class Wiring {
        @Bean Data data() { return new Data(); }
        @Bean PlatformTransactionManager transactionManager() { return new MemoryTransactions(); }
        @Bean RealtimeService realtime(Data data) { return new RealtimeService(data.sessions(), data.appointments()); }
        @Bean RealtimeSessionEvents events(org.springframework.context.ApplicationEventPublisher publisher) { return new RealtimeSessionEvents(publisher); }
        @Bean ReceptionService reception(Data data, RealtimeSessionEvents events) {
            return new ReceptionService(data.appointments(), org.mockito.Mockito.mock(PatientRepository.class),
                    org.mockito.Mockito.mock(HmacSha256Hasher.class), org.mockito.Mockito.mock(AppointmentService.class),
                    new ConsultationChatLock(data.sessions(), data.appointments()), events);
        }
        @Bean SimpMessagingTemplate broker(Data data) {
            var channel = new ExecutorSubscribableChannel(); channel.subscribe(data.messages::add);
            return new SimpMessagingTemplate(channel);
        }
        @Bean RealtimeEventListener listener(RealtimeService service, SimpMessagingTemplate broker) { return new RealtimeEventListener(service, broker); }
        @Bean RealtimeController controller(RealtimeService service) {
            return new RealtimeController(service, new WebSocketTicketService(RealtimeTestData.SECRET),
                    new JwtService(RealtimeTestData.SECRET, 3600000));
        }
        @Bean GlobalExceptionHandler errors() { return new GlobalExceptionHandler(); }
        @Bean SecurityFilterChain security(HttpSecurity http) throws Exception {
            return http.csrf(csrf -> csrf.disable()).authorizeHttpRequests(auth -> auth
                    .requestMatchers("/api/public/**").permitAll().anyRequest().authenticated()).build();
        }
    }
    static class Data {
        final UUID id = UUID.randomUUID();
        final LocalDate day = LocalDate.of(2026, 12, 4);
        final ChannelSession session = new ChannelSession();
        final List<Appointment> queue = new ArrayList<>();
        final List<Message<?>> messages = new ArrayList<>();
        int highest;
        void reset() {
            messages.clear(); queue.clear(); highest = 8;
            UserAccount doctorUser = new UserAccount(); doctorUser.setFullName("Demo doctor");
            Specialisation specialty = new Specialisation(); specialty.setName("General medicine");
            Doctor doctor = new Doctor(); doctor.setUser(doctorUser); doctor.setSpecialisation(specialty);
            session.setId(id); session.setDoctor(doctor); session.setSessionDate(day); session.setStartTime(LocalTime.of(9, 0));
            session.setMaxPatients(20); session.setStatus(SessionStatus.IN_PROGRESS); session.setSessionType(SessionType.ONLINE);
            session.setNowServing(4); session.setDelayMinutes(0);
            for (var status : List.of(AppointmentStatus.BOOKED, AppointmentStatus.BOOKED, AppointmentStatus.ARRIVED, AppointmentStatus.COMPLETED)) {
                UserAccount patientUser = new UserAccount(); patientUser.setFullName("Synthetic patient");
                Patient patient = new Patient(); patient.setId(UUID.randomUUID()); patient.setUser(patientUser);
                Appointment appointment = new Appointment(); appointment.setId(UUID.randomUUID());
                appointment.setPatient(patient); appointment.setSession(session);
                appointment.setStatus(status); queue.add(appointment);
            }
        }
        ChannelSessionRepository sessions() { return proxy(ChannelSessionRepository.class, (name, args) -> switch (name) {
            case "findById", "findByIdForUpdate" -> Optional.ofNullable(id.equals(args[0]) ? session : null);
            case "findBySessionDateGreaterThanEqualOrderBySessionDateAscStartTimeAsc" -> List.of(session);
            default -> throw new UnsupportedOperationException(name);
        }); }
        AppointmentRepository appointments() { return proxy(AppointmentRepository.class, (name, args) -> switch (name) {
            case "findMaxNumberBySessionId" -> highest;
            case "findBySessionIdOrderByAppointmentNumberAsc" -> queue;
            case "findById", "findByIdForUpdate" -> queue.stream().filter(a -> a.getId().equals(args[0])).findFirst();
            case "findSessionIdById" -> queue.stream().filter(a -> a.getId().equals(args[0])).map(a -> a.getSession().getId()).findFirst();
            case "saveAndFlush" -> args[0];
            default -> throw new UnsupportedOperationException(name);
        }); }
        interface Call { Object invoke(String name, Object[] args); }
        @SuppressWarnings("unchecked") static <T> T proxy(Class<T> type, Call call) {
            return (T) Proxy.newProxyInstance(type.getClassLoader(), new Class<?>[]{type}, (proxy, method, args) -> {
                if (method.getName().equals("toString")) return "Realtime test repository";
                if (method.getName().equals("hashCode")) return System.identityHashCode(proxy);
                if (method.getName().equals("equals")) return proxy == args[0];
                return call.invoke(method.getName(), args);
            });
        }
    }
    /** Exercises Spring synchronization without a database, including suspended after-commit reads. */
    static class MemoryTransactions extends AbstractPlatformTransactionManager {
        static class Tx { boolean active; }
        final ThreadLocal<Tx> current = new ThreadLocal<>();
        protected Object doGetTransaction() { return current.get() == null ? new Tx() : current.get(); }
        protected boolean isExistingTransaction(Object tx) { return ((Tx) tx).active; }
        protected void doBegin(Object tx, TransactionDefinition definition) { ((Tx) tx).active = true; current.set((Tx) tx); }
        protected void doCommit(DefaultTransactionStatus status) {}
        protected void doRollback(DefaultTransactionStatus status) {}
        protected Object doSuspend(Object tx) { var old = current.get(); current.remove(); return old; }
        protected void doResume(Object tx, Object suspended) { current.set((Tx) suspended); }
        protected void doCleanupAfterCompletion(Object tx) { ((Tx) tx).active = false; current.remove(); }
    }
}
