package com.medichannel.realtime;

import com.medichannel.config.WebSocketConfig;
import org.junit.jupiter.api.Test;
import org.springframework.context.annotation.*;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.Message;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.messaging.simp.SimpMessageType;
import org.springframework.messaging.simp.broker.SimpleBrokerMessageHandler;
import org.springframework.messaging.simp.stomp.*;
import org.springframework.messaging.simp.user.UserDestinationResolver;
import org.springframework.messaging.support.AbstractMessageChannel;
import org.springframework.messaging.support.MessageBuilder;
import org.springframework.messaging.SubscribableChannel;
import org.springframework.mock.web.MockServletContext;
import org.springframework.test.context.support.TestPropertySourceUtils;
import org.springframework.web.context.support.AnnotationConfigWebApplicationContext;
import java.time.Instant;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;
import static org.junit.jupiter.api.Assertions.*;

class WebSocketConfigurationTest {
    @Test void brokerPolicyAndChatServiceInitializeWithoutCircularDependency() {
        try (var context = new AnnotationConfigWebApplicationContext()) {
            context.setServletContext(new MockServletContext());
            TestPropertySourceUtils.addInlinedPropertiesToEnvironment(context,
                    "medichannel.cors.allowed-origin=http://localhost:3000");
            context.register(Wiring.class);
            context.refresh();
            var policy = context.getBean(RealtimeAccessPolicy.class);
            var inbound = context.getBean("clientInboundChannel", AbstractMessageChannel.class);
            var outbound = context.getBean("clientOutboundChannel", AbstractMessageChannel.class);
            assertTrue(inbound.getInterceptors().contains(policy));
            assertFalse(outbound.getInterceptors().isEmpty());
            assertNotNull(context.getBean(SimpMessagingTemplate.class));
            assertNotNull(context.getBean(ChatService.class));
            assertTrue(context.getBean("realtimeHeartbeats", org.springframework.scheduling.concurrent.ThreadPoolTaskScheduler.class).isRunning());
            verifyPrivateBrokerDelivery(context, policy);
        }
    }

    private void verifyPrivateBrokerDelivery(AnnotationConfigWebApplicationContext context,
            RealtimeAccessPolicy policy) {
        RealtimeTestData data = context.getBean(RealtimeTestData.class);
        WebSocketTicketService tickets = context.getBean(WebSocketTicketService.class);
        StompHeaderAccessor connect = StompHeaderAccessor.create(StompCommand.CONNECT);
        connect.setSessionId("routing-session");
        connect.setNativeHeader("Authorization", "Bearer " + tickets.issue(data.patient.getId(), Instant.now().plusSeconds(3600)));
        connect.setLeaveMutable(true);
        Message<byte[]> connected = MessageBuilder.createMessage(new byte[0], connect.getMessageHeaders());
        policy.preSend(connected, null);
        var broker = context.getBean(SimpleBrokerMessageHandler.class);
        broker.handleMessage(connected);

        StompHeaderAccessor subscribe = StompHeaderAccessor.create(StompCommand.SUBSCRIBE);
        subscribe.setSessionId("routing-session"); subscribe.setSubscriptionId("notice");
        subscribe.setDestination("/user/queue/notifications"); subscribe.setLeaveMutable(true);
        Message<byte[]> request = MessageBuilder.createMessage(new byte[0], subscribe.getMessageHeaders());
        policy.preSend(request, null);
        var resolved = context.getBean(UserDestinationResolver.class).resolveDestination(request);
        assertNotNull(resolved);
        String target = resolved.getTargetDestinations().iterator().next();
        assertEquals("/queue/notifications-userrouting-session", target);
        StompHeaderAccessor physical = StompHeaderAccessor.wrap(request);
        physical.setDestination(target);
        broker.handleMessage(MessageBuilder.createMessage(new byte[0], physical.getMessageHeaders()));

        var received = new LinkedBlockingQueue<Message<?>>();
        var outbound = context.getBean("clientOutboundChannel", SubscribableChannel.class);
        org.springframework.messaging.MessageHandler collector = message -> {
            if (SimpMessageHeaderAccessor.getMessageType(message.getHeaders()) == SimpMessageType.MESSAGE)
                received.add(message);
        };
        outbound.subscribe(collector);
        try {
            context.getBean(SimpMessagingTemplate.class).convertAndSend(target, "routing-check");
            Message<?> delivery = received.poll(3, TimeUnit.SECONDS);
            assertNotNull(delivery, "The outbound policy must allow the real broker's private destination");
            assertEquals("routing-session", SimpMessageHeaderAccessor.getSessionId(delivery.getHeaders()));
            assertEquals("notice", SimpMessageHeaderAccessor.getSubscriptionId(delivery.getHeaders()));
        } catch (InterruptedException ex) {
            Thread.currentThread().interrupt();
            fail(ex);
        } finally {
            outbound.unsubscribe(collector);
        }
    }

    @Configuration
    @Import(WebSocketConfig.class)
    static class Wiring {
        @Bean RealtimeTestData fixture() { return new RealtimeTestData(); }
        @Bean WebSocketTicketService tickets() { return new WebSocketTicketService(RealtimeTestData.SECRET); }
        @Bean ChatAccessService chatAccess(RealtimeTestData data) { return new ChatAccessService(data.bookings); }
        @Bean RealtimeAccessPolicy access(WebSocketTicketService tickets, RealtimeTestData data, ChatAccessService chat) {
            return new RealtimeAccessPolicy(tickets, data.users, chat);
        }
        @Bean ChatService chat(RealtimeTestData data, SimpMessagingTemplate broker, ChatAccessService access) {
            return new ChatService(data.bookings, null, null, access, null, null);
        }
    }
}
