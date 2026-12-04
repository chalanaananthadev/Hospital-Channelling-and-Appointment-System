package com.medichannel.realtime;

import com.medichannel.entity.UserAccount;
import com.medichannel.enums.Role;
import com.medichannel.security.JwtService;
import org.junit.jupiter.api.Test;
import org.springframework.messaging.*;
import org.springframework.messaging.simp.*;
import org.springframework.messaging.simp.stomp.*;
import org.springframework.messaging.support.MessageBuilder;
import org.springframework.messaging.support.MessageHeaderAccessor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;
import java.time.*;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class RealtimeAccessPolicyTest {
    private final RealtimeTestData data = new RealtimeTestData();
    private final MutableClock clock = new MutableClock();
    private final WebSocketTicketService tickets = new WebSocketTicketService(RealtimeTestData.SECRET);
    private final RealtimeAccessPolicy policy = new RealtimeAccessPolicy(tickets, data.users,
            new ChatAccessService(data.bookings), clock);
    private final String chat = "/user/queue/chat." + data.appointment.getId();

    @Test void validTicketSetsServerAuthenticatedIdentity() {
        Message<?> connect = connect(data.patient);
        assertEquals(data.patient.getId().toString(),
                MessageHeaderAccessor.getAccessor(connect, StompHeaderAccessor.class).getUser().getName());
    }
    @Test void badBlankExpiredAndOrdinaryLoginTokensAreRejected() {
        for (String auth : new String[]{"", "Basic x", "Bearer invalid", "Bearer " +
                tickets.issue(data.patient.getId(), Instant.now().minusSeconds(10)), "Bearer " +
                new JwtService(RealtimeTestData.SECRET, 3600000).issueToken(data.patient)}) {
            assertThrows(AccessDeniedException.class, () -> inbound(StompCommand.CONNECT, null, null, auth));
        }
    }
    @Test void inactiveLockedPasswordChangeAndMissingAccountsCannotConnect() {
        data.patient.setActive(false); assertDeniedConnect(); data.patient.setActive(true);
        data.patient.setLockedUntil(clock.instant().plusSeconds(100)); assertDeniedConnect();
        data.patient.setLockedUntil(null); data.patient.setMustChangePassword(true); assertDeniedConnect();
        data.patient.setMustChangePassword(false); data.accounts.clear(); assertDeniedConnect();
    }
    @Test void anonymousCanSubscribeOnlyToPublicFeeds() {
        anonymous();
        subscribe("a", "/topic/sessions");
        subscribe("b", "/topic/session." + UUID.randomUUID() + ".queue");
        subscribe("c", "/topic/session." + UUID.randomUUID() + ".slots");
        deniedSubscribe("d", "/user/queue/notifications"); deniedSubscribe("e", chat);
        deniedSubscribe("f", "/topic/anything");
    }
    @Test void ownQueuesAndParticipantChatAreAllowedButArbitraryQueuesAreDenied() {
        connect(data.patient);
        subscribe("a", "/user/queue/notifications"); subscribe("b", "/user/queue/errors");
        subscribe("c", "/user/queue/appointments"); subscribe("d", chat);
        subscribe("e", chat.replace("chat.", "chat-state."));
        deniedSubscribe("f", "/queue/notifications");
        deniedSubscribe("g", "/user/another-user/queue/notifications");
        deniedSubscribe("h", "/topic/session.invalid.queue");
    }
    @Test void unrelatedUserCannotSubscribeOrSendToChat() {
        connect(data.account(Role.CUSTOMER));
        deniedSubscribe("a", chat);
        assertThrows(AccessDeniedException.class, () -> send("/app/chat/" + data.appointment.getId() + "/send"));
    }
    @Test void onlyParticipantChatAndTypingSendPathsAreAllowed() {
        connect(data.doctor);
        send("/app/chat/" + data.appointment.getId() + "/send");
        send("/app/chat/" + data.appointment.getId() + "/typing");
        for (String destination : new String[]{"/topic/sessions", "/queue/notifications", "/app/other", "/user/queue/errors"})
            assertThrows(AccessDeniedException.class, () -> send(destination));
    }
    @Test void anonymousCannotPublish() {
        anonymous();
        assertThrows(AccessDeniedException.class, () -> send("/app/chat/" + data.appointment.getId() + "/send"));
    }
    @Test void sendRateLimitResetsInTheNextSecond() {
        connect(data.patient);
        String path = "/app/chat/" + data.appointment.getId() + "/typing";
        for (int i = 0; i < 15; i++) send(path);
        assertThrows(AccessDeniedException.class, () -> send(path));
        clock.advance(1); send(path);
    }
    @Test void subscriptionLimitDuplicateIdsAndUnsubscribeAreHandled() {
        anonymous(); subscribe("0", "/topic/sessions");
        deniedSubscribe("0", "/topic/sessions");
        for (int i = 1; i < 128; i++) subscribe("" + i, "/topic/sessions");
        deniedSubscribe("overflow", "/topic/sessions");
        inbound(StompCommand.UNSUBSCRIBE, "0", null, null);
        subscribe("replacement", "/topic/sessions");
        assertNull(policy.outbound(delivery("s", "0", "/topic/sessions")));
    }
    @Test void outboundFailsClosedWithoutConnectionSubscriptionOrCorrectDestination() {
        assertNull(policy.outbound(delivery("s", "a", "/topic/sessions")));
        anonymous();
        assertNull(policy.outbound(delivery("s", "a", "/topic/sessions")));
        subscribe("a", "/topic/sessions");
        assertNull(policy.outbound(delivery("s", "a", "/queue/notifications-users")));
        assertNull(policy.outbound(delivery("other-session", "a", "/topic/sessions")));
    }
    @Test void anonymousOutboundAllowsOnlyTheSubscribedPublicFeed() {
        anonymous(); subscribe("a", "/topic/sessions");
        Message<?> message = delivery("s", "a", "/topic/sessions");
        assertSame(message, policy.outbound(message));
        assertNull(policy.outbound(delivery("s", "a", "/user/queue/notifications")));
    }
    @Test void privateDeliveryRequiresCorrectSessionResolvedQueue() {
        connect(data.patient); subscribe("a", "/user/queue/notifications");
        Message<?> message = delivery("s", "a", "/queue/notifications-users");
        assertSame(message, policy.outbound(message));
        assertNull(policy.outbound(delivery("s", "a", "/queue/notifications-userother")));
        assertNull(policy.outbound(delivery("s", "a", "/user/queue/notifications")));
    }
    @Test void outboundRechecksChatOwnershipForMessagesAndState() {
        connect(data.patient); subscribe("a", chat);
        subscribe("b", chat.replace("chat.", "chat-state."));
        Message<?> message = delivery("s", "a", chat.substring(5) + "-users");
        Message<?> state = delivery("s", "b", chat.substring(5).replace("chat.", "chat-state.") + "-users");
        assertSame(message, policy.outbound(message)); assertSame(state, policy.outbound(state));
        data.appointment.getPatient().setUser(data.account(Role.CUSTOMER));
        assertNull(policy.outbound(message)); assertNull(policy.outbound(state));
    }
    @Test void expiredLoginBlocksExistingSubscriptionsAndFurtherSends() {
        connect(data.patient); subscribe("a", "/user/queue/notifications");
        clock.advance(3601);
        assertNull(policy.outbound(delivery("s", "a", "/queue/notifications-users")));
        deniedSubscribe("b", "/topic/sessions");
        assertThrows(AccessDeniedException.class, () -> send("/app/chat/" + data.appointment.getId() + "/send"));
    }
    @Test void accountChangesBlockExistingDelivery() {
        connect(data.patient); subscribe("a", "/user/queue/notifications");
        Message<?> message = delivery("s", "a", "/queue/notifications-users");
        data.patient.setActive(false); assertNull(policy.outbound(message)); data.patient.setActive(true);
        data.patient.setLockedUntil(clock.instant().plusSeconds(100)); assertNull(policy.outbound(message));
        data.patient.setLockedUntil(null); data.patient.setMustChangePassword(true); assertNull(policy.outbound(message));
        data.patient.setMustChangePassword(false); data.accounts.clear(); assertNull(policy.outbound(message));
    }
    @Test void controlFramesAreNotSuppressedEvenWithoutConnection() {
        SimpMessageHeaderAccessor headers = SimpMessageHeaderAccessor.create(SimpMessageType.CONNECT_ACK);
        Message<?> message = MessageBuilder.createMessage(new byte[0], headers.getMessageHeaders());
        assertSame(message, policy.outbound(message));
    }
    @Test void disconnectAndTransportDisconnectEventClearTracking() {
        anonymous(); subscribe("a", "/topic/sessions");
        inbound(StompCommand.DISCONNECT, null, null, null);
        assertNull(policy.outbound(delivery("s", "a", "/topic/sessions")));
        anonymous(); subscribe("a", "/topic/sessions");
        policy.disconnected(new SessionDisconnectEvent(this, delivery("s", "a", "/topic/sessions"), "s", CloseStatus.NORMAL));
        assertNull(policy.outbound(delivery("s", "a", "/topic/sessions")));
        assertDoesNotThrow(() -> inbound(StompCommand.DISCONNECT, null, null, null));
    }
    @Test void duplicateConnectAndFramesBeforeConnectAreRejected() {
        deniedSubscribe("a", "/topic/sessions");
        anonymous(); assertThrows(AccessDeniedException.class, this::anonymous);
    }

    private Message<?> connect(UserAccount user) {
        return inbound(StompCommand.CONNECT, null, null,
                "Bearer " + tickets.issue(user.getId(), clock.instant().plusSeconds(3600)));
    }
    private void assertDeniedConnect() { assertThrows(AccessDeniedException.class, () -> connect(data.patient)); }
    private void anonymous() { inbound(StompCommand.CONNECT, null, null, null); }
    private void subscribe(String id, String destination) { inbound(StompCommand.SUBSCRIBE, id, destination, null); }
    private void deniedSubscribe(String id, String destination) {
        assertThrows(AccessDeniedException.class, () -> subscribe(id, destination));
    }
    private void send(String destination) { inbound(StompCommand.SEND, null, destination, null); }
    private Message<?> inbound(StompCommand command, String id, String destination, String auth) {
        StompHeaderAccessor headers = StompHeaderAccessor.create(command);
        headers.setSessionId("s"); headers.setSubscriptionId(id); headers.setDestination(destination);
        if (auth != null) headers.setNativeHeader("Authorization", auth);
        headers.setLeaveMutable(true);
        Message<?> message = MessageBuilder.createMessage(new byte[0], headers.getMessageHeaders());
        assertSame(message, policy.preSend(message, null));
        return message;
    }
    private Message<byte[]> delivery(String session, String subscription, String destination) {
        SimpMessageHeaderAccessor headers = SimpMessageHeaderAccessor.create(SimpMessageType.MESSAGE);
        headers.setSessionId(session); headers.setSubscriptionId(subscription); headers.setDestination(destination);
        return MessageBuilder.createMessage(new byte[0], headers.getMessageHeaders());
    }
    static class MutableClock extends Clock {
        private Instant time = Instant.now();
        void advance(long seconds) { time = time.plusSeconds(seconds); }
        public ZoneId getZone() { return ZoneOffset.UTC; }
        public Clock withZone(ZoneId zone) { return this; }
        public Instant instant() { return time; }
    }
}
