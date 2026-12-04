package com.medichannel.realtime;

import com.medichannel.entity.UserAccount;
import com.medichannel.repository.UserAccountRepository;
import com.medichannel.security.AuthenticatedUser;
import org.springframework.context.event.EventListener;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.*;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.messaging.simp.stomp.*;
import org.springframework.messaging.support.ChannelInterceptor;
import org.springframework.messaging.support.MessageHeaderAccessor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

import java.time.Clock;
import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.regex.Pattern;

/** An allowlist, applied before STOMP messages reach either the app or the simple broker. */
@Component
public class RealtimeAccessPolicy implements ChannelInterceptor {
    private static final String UUID_PATTERN = "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}";
    private static final Pattern PUBLIC = Pattern.compile("/topic/session\\." + UUID_PATTERN + "\\.(queue|slots)");
    private static final Pattern CHAT_SUB = Pattern.compile("/user/queue/chat(?:-state)?\\.(" + UUID_PATTERN + ")");
    private static final Pattern CHAT_SEND = Pattern.compile("/app/chat/(" + UUID_PATTERN + ")/(send|typing)");
    private final WebSocketTicketService tickets;
    private final UserAccountRepository users;
    private final ChatAccessService chat;
    private final Clock clock;
    private final Map<String, Connection> connections = new ConcurrentHashMap<>();

    private static class Connection {
        UUID userId;
        long expiresAt;
        final Map<String, String> subscriptions = new ConcurrentHashMap<>();
        long rateWindow;
        int sent;
    }

    @Autowired
    public RealtimeAccessPolicy(WebSocketTicketService tickets, UserAccountRepository users, ChatAccessService chat) {
        this(tickets, users, chat, Clock.systemUTC());
    }

    RealtimeAccessPolicy(WebSocketTicketService tickets, UserAccountRepository users, ChatAccessService chat, Clock clock) {
        this.tickets = tickets;
        this.users = users;
        this.chat = chat;
        this.clock = clock;
    }

    @Override public Message<?> preSend(Message<?> message, MessageChannel channel) {
        StompHeaderAccessor headers = MessageHeaderAccessor.getAccessor(message, StompHeaderAccessor.class);
        if (headers == null || headers.getCommand() == null) return message;
        String sessionId = headers.getSessionId();
        if (sessionId == null) throw denied();
        StompCommand command = headers.getCommand();
        if (command == StompCommand.CONNECT) {
            Connection connection = new Connection();
            String authorization = headers.getFirstNativeHeader("Authorization");
            if (authorization != null) {
                try {
                    if (!authorization.startsWith("Bearer ")) throw denied();
                    var claims = tickets.verify(authorization.substring(7));
                    connection.userId = UUID.fromString(claims.getSubject());
                    connection.expiresAt = ((Number) claims.get("loginExpiresAt")).longValue();
                    UserAccount user = activeUser(connection);
                    AuthenticatedUser principal = new AuthenticatedUser(user);
                    headers.setUser(new UsernamePasswordAuthenticationToken(principal, null, principal.getAuthorities()));
                } catch (Exception ex) {
                    throw denied();
                }
            } else {
                // Anonymous clients may read only the explicitly public, non-sensitive session feed.
                headers.setUser(null);
            }
            if (connections.putIfAbsent(sessionId, connection) != null) throw denied();
            return message;
        }
        // Transport cleanup may already have removed this record before a synthetic DISCONNECT.
        if (command == StompCommand.DISCONNECT) {
            connections.remove(sessionId);
            return message;
        }
        Connection connection = connections.get(sessionId);
        if (connection == null) throw denied();
        if (command == StompCommand.UNSUBSCRIBE) {
            if (headers.getSubscriptionId() == null) throw denied();
            connection.subscriptions.remove(headers.getSubscriptionId());
            return message;
        }
        if (command == StompCommand.SUBSCRIBE) {
            String destination = headers.getDestination();
            if (destination == null || headers.getSubscriptionId() == null) throw denied();
            if (!"/topic/sessions".equals(destination) && !PUBLIC.matcher(destination).matches()) {
                UserAccount user = activeUser(connection);
                var match = CHAT_SUB.matcher(destination);
                if (match.matches()) chat.authorize(UUID.fromString(match.group(1)), user);
                else if (!Set.of("/user/queue/notifications", "/user/queue/errors", "/user/queue/appointments").contains(destination)) throw denied();
            } else if (connection.userId != null) activeUser(connection);
            synchronized (connection) {
                if (connection.subscriptions.size() >= 128
                        || connection.subscriptions.putIfAbsent(headers.getSubscriptionId(), destination) != null) throw denied();
            }
        } else if (command == StompCommand.SEND) {
            UserAccount user = activeUser(connection);
            var match = CHAT_SEND.matcher(Objects.toString(headers.getDestination(), ""));
            if (!match.matches()) throw denied(); // Cannot publish to /topic, /queue or arbitrary app paths.
            synchronized (connection) {
                long window = clock.millis() / 1000;
                if (window != connection.rateWindow) { connection.rateWindow = window; connection.sent = 0; }
                if (++connection.sent > 15) throw new AccessDeniedException("Please slow down");
            }
            chat.authorize(UUID.fromString(match.group(1)), user);
        } else if (command != StompCommand.ACK && command != StompCommand.NACK) {
            throw denied();
        }
        return message;
    }

    public Message<?> outbound(Message<?> message) {
        // CONNECTED, ERROR and heartbeat frames must still reach the transport.
        if (SimpMessageHeaderAccessor.getMessageType(message.getHeaders()) != org.springframework.messaging.simp.SimpMessageType.MESSAGE)
            return message;
        String sessionId = SimpMessageHeaderAccessor.getSessionId(message.getHeaders());
        Connection connection = sessionId == null ? null : connections.get(sessionId);
        if (connection == null) return null;
        String subscriptionId = SimpMessageHeaderAccessor.getSubscriptionId(message.getHeaders());
        String logical = subscriptionId == null ? null : connection.subscriptions.get(subscriptionId);
        if (logical == null) return null;
        String destination = SimpMessageHeaderAccessor.getDestination(message.getHeaders());
        boolean publicFeed = "/topic/sessions".equals(logical) || PUBLIC.matcher(logical).matches();
        // The simple broker resolves a user's queue to /queue/...-user{sessionId}.
        String expected = publicFeed ? logical : logical.substring("/user".length()) + "-user" + sessionId;
        if (!expected.equals(destination)) return null;
        if (connection.userId == null) return publicFeed ? message : null;
        try {
            UserAccount user = activeUser(connection);
            var match = CHAT_SUB.matcher(logical);
            if (match.matches()) chat.authorize(UUID.fromString(match.group(1)), user);
            return message;
        } catch (RuntimeException ex) { return null; }
    }

    private UserAccount activeUser(Connection connection) {
        if (connection.userId == null || connection.expiresAt <= clock.millis()) throw denied();
        return users.findById(connection.userId)
                .filter(user -> user.isActive() && !user.isLocked(Instant.now(clock)) && !user.isMustChangePassword())
                .orElseThrow(this::denied);
    }

    private AccessDeniedException denied() { return new AccessDeniedException("Realtime access denied"); }

    @EventListener public void disconnected(SessionDisconnectEvent event) { connections.remove(event.getSessionId()); }
}
