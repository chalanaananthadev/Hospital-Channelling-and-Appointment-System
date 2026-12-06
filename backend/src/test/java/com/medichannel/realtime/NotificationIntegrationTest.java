package com.medichannel.realtime;

import com.medichannel.entity.*;
import com.medichannel.enums.*;
import com.medichannel.enums.Role;
import com.medichannel.event.*;
import com.medichannel.dto.session.SessionDelayRequest;
import com.medichannel.exception.GlobalExceptionHandler;
import com.medichannel.repository.*;
import com.medichannel.security.AuthenticatedUser;
import com.medichannel.service.*;
import org.junit.jupiter.api.*;
import org.springframework.context.annotation.*;
import org.springframework.messaging.Message;
import org.springframework.messaging.simp.*;
import org.springframework.messaging.support.ExecutorSubscribableChannel;
import org.springframework.mock.web.MockServletContext;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.test.web.servlet.*;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.annotation.EnableTransactionManagement;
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

@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class NotificationIntegrationTest {
    private AnnotationConfigWebApplicationContext context;
    private Data data;
    private TransactionTemplate tx;
    private MockMvc mvc;
    @BeforeAll void start() {
        context = new AnnotationConfigWebApplicationContext(); context.setServletContext(new MockServletContext());
        context.register(Wiring.class); context.refresh(); data = context.getBean(Data.class);
        tx = new TransactionTemplate(context.getBean(PlatformTransactionManager.class));
        mvc = MockMvcBuilders.webAppContextSetup(context).apply(springSecurity()).build();
    }
    @AfterAll void close() { context.close(); }
    @BeforeEach void reset() { data.reset(); }
    void call() { tx.executeWithoutResult(status -> context.publishEvent(data.call(data.a.getId(), data.b.getId()))); }
    NotificationService service() { return context.getBean(NotificationService.class); }
    ChannelSessionService sessions() { return context.getBean(ChannelSessionService.class); }
    @Test void onlineCallCreatesOnlyTheThreeExpectedPrivateAlertsAfterCommit() {
        tx.executeWithoutResult(status -> {
            context.publishEvent(data.call(data.a.getId(), data.b.getId()));
            assertTrue(data.rows.isEmpty()); assertTrue(data.messages.isEmpty());
        });
        assertEquals(3, data.rows.size());
        assertEquals(Set.of(NotificationType.CALLED, NotificationType.CONSULTATION_STARTED, NotificationType.THREE_AWAY),
                new HashSet<>(data.rows.values().stream().map(AppNotification::getNotificationType).toList()));
        assertEquals(2, service().list(data.a.getId()).unreadCount());
        assertEquals(1, service().list(data.b.getId()).unreadCount());
        assertEquals(0, service().list(data.c.getId()).unreadCount());
        assertEquals(3, data.messages.size());
        for (Message<?> message : data.messages) {
            String destination = SimpMessageHeaderAccessor.getDestination(message.getHeaders());
            assertTrue(destination.equals("/user/" + data.a.getId() + "/queue/notifications")
                    || destination.equals("/user/" + data.b.getId() + "/queue/notifications"));
            assertInstanceOf(RealtimeModels.NotificationChange.class, message.getPayload());
        }
    }
    @Test void physicalCallHasNoOnlineConsultationAlert() {
        data.called.setAppointmentType(SessionType.PHYSICAL); call();
        assertEquals(2, data.rows.size());
        assertTrue(data.rows.values().stream().noneMatch(row -> row.getNotificationType() == NotificationType.CONSULTATION_STARTED));
    }
    @Test void cancelledThreeAwayAndWrongRecipientsAreNotNotified() {
        data.threeAway.setStatus(AppointmentStatus.CANCELLED); call();
        assertEquals(0, service().list(data.b.getId()).unreadCount());
        data.reset();
        tx.executeWithoutResult(status -> context.publishEvent(data.call(data.c.getId(), UUID.randomUUID())));
        assertTrue(data.rows.isEmpty());
    }
    @Test void missingNumberAndMissingBookingDoNotLeakAlerts() {
        data.threeAway.setAppointmentNumber(5); call();
        assertEquals(0, service().list(data.b.getId()).unreadCount());
        data.reset(); data.bookings.clear(); call(); assertTrue(data.rows.isEmpty());
    }
    @Test void disabledOrNonPatientRecipientsAreSkipped() {
        data.a.setActive(false); call(); assertEquals(1, data.rows.size());
        data.reset(); data.a.setRole(Role.MANAGER); call(); assertEquals(1, data.rows.size());
    }
    @Test void rollbackAndNonTransactionalEventsDoNotCreateNotifications() {
        context.publishEvent(data.call(data.a.getId(), data.b.getId())); assertTrue(data.rows.isEmpty());
        tx.executeWithoutResult(status -> { context.publishEvent(data.call(data.a.getId(), data.b.getId())); status.setRollbackOnly(); });
        assertTrue(data.rows.isEmpty()); assertTrue(data.messages.isEmpty());
    }
    @Test void actualDelayServiceTargetsUserIdsNotPatientRecordIds() {
        sessions().delaySession(data.session.getId(), new SessionDelayRequest(15));
        assertEquals(3, data.rows.size());
        assertEquals(Set.of(data.a.getId(), data.b.getId(), data.c.getId()),
                new HashSet<>(data.rows.values().stream().map(row -> row.getUser().getId()).toList()));
        for (AppNotification row : data.rows.values()) {
            assertEquals(NotificationType.SESSION_DELAYED, row.getNotificationType());
            assertTrue(row.getBody().contains("15 minutes"));
            assertNotEquals(row.getAppointment().getPatient().getId(), row.getUser().getId());
        }
    }
    @Test void unchangedDelayDoesNotNotifyButResetToZeroDoes() {
        sessions().delaySession(data.session.getId(), new SessionDelayRequest(0)); assertTrue(data.rows.isEmpty());
        data.session.setDelayMinutes(10);
        sessions().delaySession(data.session.getId(), new SessionDelayRequest(0)); assertEquals(3, data.rows.size());
        assertTrue(data.rows.values().stream().allMatch(row -> row.getBody().contains("0 minutes")));
    }
    @Test void actualCancellationServiceTargetsEachAffectedAccountOnce() {
        sessions().cancelSession(data.session.getId(), data.a, "127.0.0.1");
        assertEquals(3, data.rows.size());
        assertTrue(data.rows.values().stream().allMatch(row -> row.getNotificationType() == NotificationType.SESSION_CANCELLED));
        assertTrue(data.bookings.stream().allMatch(a -> a.getStatus() == AppointmentStatus.CANCELLED));
    }
    @Test void ordinarySessionUpdatesDoNotCreateNotifications() {
        tx.executeWithoutResult(status -> context.publishEvent(new SessionChangedEvent(data.session.getId(),
                SessionChangedEvent.ChangeType.UPDATED, SessionStatus.OPEN, 0, 5, List.of(data.a.getId()))));
        assertTrue(data.rows.isEmpty());
    }
    @Test void cancellationDoesNotRewriteOrNotifyNoShowAndCompletedPatients() {
        data.bookings.get(0).setStatus(AppointmentStatus.NO_SHOW);
        data.bookings.get(1).setStatus(AppointmentStatus.COMPLETED);
        sessions().cancelSession(data.session.getId(), data.a, "127.0.0.1");
        assertEquals(AppointmentStatus.NO_SHOW, data.bookings.get(0).getStatus());
        assertEquals(AppointmentStatus.COMPLETED, data.bookings.get(1).getStatus());
        assertEquals(1, data.rows.size());
        AppNotification notification = data.rows.values().iterator().next();
        assertEquals(data.bookings.get(2).getPatient().getUser().getId(), notification.getUser().getId());
        assertEquals(NotificationType.SESSION_CANCELLED, notification.getNotificationType());
    }
    @Test void storeOrDeliveryFailuresDoNotUndoTheBusinessAction() {
        data.failSave = true; assertDoesNotThrow(this::call); assertTrue(data.rows.isEmpty());
        data.failSave = false; data.failDelivery = true; assertDoesNotThrow(this::call);
        assertEquals(3, data.rows.size()); assertEquals(2, service().list(data.a.getId()).unreadCount());
    }
    @Test void ownReadIsIdempotentAndSignalsOtherTabsAfterCommit() {
        call(); data.messages.clear(); var row = data.rows.values().stream().filter(n -> n.getUser() == data.a).findFirst().orElseThrow();
        tx.executeWithoutResult(status -> { service().markRead(row.getId(), data.a.getId()); assertTrue(data.messages.isEmpty()); });
        assertEquals(1, service().list(data.a.getId()).unreadCount()); assertEquals(1, data.messages.size());
        assertEquals("READ", ((RealtimeModels.NotificationChange) data.messages.getFirst().getPayload()).kind());
        service().markRead(row.getId(), data.a.getId()); assertEquals(1, data.messages.size());
    }
    @Test void endpointsAreOwnedNoStoreAndRejectAnotherUsersId() throws Exception {
        call(); UUID id = service().list(data.a.getId()).items().getFirst().id();
        mvc.perform(get("/api/realtime/notifications").with(as(data.a)))
                .andExpect(status().isOk()).andExpect(header().string("Cache-Control", "no-store"))
                .andExpect(jsonPath("$.unreadCount").value(2)).andExpect(jsonPath("$.items.length()").value(2))
                .andExpect(jsonPath("$.items[0].createdAt").isString()).andExpect(jsonPath("$.items[0].userId").doesNotExist());
        mvc.perform(patch("/api/realtime/notifications/" + id + "/read").with(as(data.c))).andExpect(status().isNotFound());
        mvc.perform(patch("/api/realtime/notifications/" + id + "/read").with(as(data.a)))
                .andExpect(status().isNoContent()).andExpect(header().string("Cache-Control", "no-store"));
    }
    @Test void guestAndPasswordChangeAccountsCannotReadNotifications() throws Exception {
        mvc.perform(get("/api/realtime/notifications")).andExpect(status().isForbidden());
        data.a.setMustChangePassword(true);
        mvc.perform(get("/api/realtime/notifications").with(as(data.a))).andExpect(status().isForbidden());
    }
    @Test void listIsLimitedToFiftyWhileUnreadCountCoversAllRows() {
        for (int i = 0; i < 75; i++) data.save(data.row(data.a));
        assertEquals(50, service().list(data.a.getId()).items().size());
        assertEquals(75, service().list(data.a.getId()).unreadCount());
    }
    private org.springframework.test.web.servlet.request.RequestPostProcessor as(UserAccount account) {
        var actor = new AuthenticatedUser(account);
        return authentication(new UsernamePasswordAuthenticationToken(actor, null, actor.getAuthorities()));
    }

    @Configuration @EnableWebMvc @EnableWebSecurity @EnableTransactionManagement
    static class Wiring {
        @Bean Data data() { return new Data(); }
        @Bean PlatformTransactionManager transactionManager() { return new SessionRealtimeIntegrationTest.MemoryTransactions(); }
        @Bean NotificationService notifications(Data d, org.springframework.context.ApplicationEventPublisher events) {
            return new NotificationService(d.notificationRepository(), d.appointments(), d.users(), events);
        }
        @Bean NotificationEventListener listener(NotificationService service, Data d) {
            var channel = new ExecutorSubscribableChannel(); channel.subscribe(message -> {
                if (d.failDelivery) throw new IllegalStateException("test transport failure"); d.messages.add(message);
            });
            return new NotificationEventListener(service, new SimpMessagingTemplate(channel));
        }
        @Bean NotificationController controller(NotificationService service) { return new NotificationController(service); }
        @Bean GlobalExceptionHandler errors() { return new GlobalExceptionHandler(); }
        @Bean ChannelSessionService sessions(Data d, org.springframework.context.ApplicationEventPublisher events) {
            AuditLogRepository audit = SessionRealtimeIntegrationTest.Data.proxy(AuditLogRepository.class, (name, args) -> args[0]);
            return new ChannelSessionService(d.sessions(), null, null, d.appointments(), new AuditService(audit), events, new ConsultationChatLock(d.sessions(), d.appointments()));
        }
        @Bean SecurityFilterChain security(HttpSecurity http) throws Exception {
            return http.csrf(csrf -> csrf.disable()).authorizeHttpRequests(auth -> auth.anyRequest().authenticated()).build();
        }
    }
    static class Data {
        UserAccount a, b, c;
        ChannelSession session;
        Appointment called, threeAway;
        List<Appointment> bookings = new ArrayList<>();
        Map<UUID, AppNotification> rows = new LinkedHashMap<>();
        Map<UUID, UserAccount> accounts = new HashMap<>();
        List<Message<?>> messages = new ArrayList<>();
        boolean failSave, failDelivery;
        void reset() {
            rows.clear(); accounts.clear(); messages.clear(); bookings.clear(); failSave = failDelivery = false;
            a = account(); b = account(); c = account();
            var specialty = new Specialisation(); specialty.setId(UUID.randomUUID()); specialty.setName("Demo");
            var doctor = new Doctor(); doctor.setId(UUID.randomUUID()); doctor.setUser(a); doctor.setSpecialisation(specialty);
            session = new ChannelSession(); session.setId(UUID.randomUUID()); session.setDoctor(doctor);
            session.setSessionType(SessionType.ONLINE); session.setStatus(SessionStatus.IN_PROGRESS); session.setMaxPatients(8);
            session.setSessionDate(LocalDate.of(2026, 12, 4)); session.setStartTime(LocalTime.of(9, 0));
            session.setEndTime(LocalTime.of(12, 0)); session.setMinutesPerPatient(10); session.setFee(BigDecimal.TEN); session.setNowServing(1);
            called = booking(a, 1, AppointmentStatus.IN_CONSULTATION);
            booking(c, 2, AppointmentStatus.BOOKED); threeAway = booking(b, 4, AppointmentStatus.BOOKED);
        }
        UserAccount account() { var u = new UserAccount(); u.setId(UUID.randomUUID()); u.setRole(Role.CUSTOMER); u.setActive(true); u.setFullName("Demo"); accounts.put(u.getId(), u); return u; }
        Appointment booking(UserAccount user, int number, AppointmentStatus status) {
            var p = new Patient(); p.setId(UUID.randomUUID()); p.setUser(user);
            var appt = new Appointment(); appt.setId(UUID.randomUUID()); appt.setPatient(p); appt.setSession(session);
            appt.setAppointmentNumber(number); appt.setAppointmentType(SessionType.ONLINE); appt.setStatus(status); bookings.add(appt); return appt;
        }
        QueueUpdatedEvent call(UUID calledUser, UUID threeUser) { return new QueueUpdatedEvent(session.getId(), QueueUpdatedEvent.ActionType.PATIENT_CALLED,
                session.getStatus(), session.getSessionType(), 1, called.getId(), called.getStatus(), calledUser, threeUser); }
        AppNotification row(UserAccount user) { var n = new AppNotification(); n.setUser(user); n.setTitle("Demo"); n.setBody("Demo"); n.setNotificationType(NotificationType.CALLED); return n; }
        AppNotification save(AppNotification n) {
            if (failSave) throw new IllegalStateException("test database failure");
            if (n.getId() == null) n.setId(UUID.randomUUID());
            if (n.getCreatedAt() == null) n.setCreatedAt(Instant.now().plusNanos(rows.size()));
            rows.put(n.getId(), n); return n;
        }
        AppNotificationRepository notificationRepository() { return SessionRealtimeIntegrationTest.Data.proxy(AppNotificationRepository.class, (name, args) -> switch (name) {
            case "saveAndFlush" -> save((AppNotification) args[0]);
            case "findByIdAndUserId" -> Optional.ofNullable(rows.get(args[0])).filter(n -> n.getUser().getId().equals(args[1]));
            case "countByUserIdAndReadFalse" -> rows.values().stream().filter(n -> n.getUser().getId().equals(args[0]) && !n.isRead()).count();
            case "findByUserIdOrderByCreatedAtDesc" -> rows.values().stream().filter(n -> n.getUser().getId().equals(args[0]))
                    .sorted(Comparator.comparing(AppNotification::getCreatedAt).reversed()).limit(50).toList();
            default -> throw new UnsupportedOperationException(name);
        }); }
        UserAccountRepository users() { return SessionRealtimeIntegrationTest.Data.proxy(UserAccountRepository.class, (name, args) -> Optional.ofNullable(accounts.get(args[0]))); }
        AppointmentRepository appointments() { return SessionRealtimeIntegrationTest.Data.proxy(AppointmentRepository.class, (name, args) -> switch (name) {
            case "findWithDetailsById" -> bookings.stream().filter(a -> a.getId().equals(args[0])).findFirst();
            case "findBySessionIdOrderByAppointmentNumberAsc" -> bookings;
            case "saveAll" -> args[0];
            case "countActiveBySessionId" -> bookings.stream().filter(a -> a.getStatus() != AppointmentStatus.CANCELLED).count();
            case "findMaxNumberBySessionId" -> 4;
            default -> throw new UnsupportedOperationException(name);
        }); }
        ChannelSessionRepository sessions() { return SessionRealtimeIntegrationTest.Data.proxy(ChannelSessionRepository.class, (name, args) -> switch (name) {
            case "findWithDetailsById", "findByIdForUpdate" -> Optional.of(session);
            case "save" -> args[0];
            default -> throw new UnsupportedOperationException(name);
        }); }
    }
}
