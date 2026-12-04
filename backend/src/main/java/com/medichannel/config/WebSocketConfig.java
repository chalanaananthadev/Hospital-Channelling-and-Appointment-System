package com.medichannel.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketTransportRegistration;
import org.springframework.messaging.simp.config.ChannelRegistration;
import org.springframework.messaging.support.ChannelInterceptor;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.context.annotation.Bean;
import org.springframework.scheduling.concurrent.ThreadPoolTaskScheduler;
import com.medichannel.realtime.RealtimeAccessPolicy;

/**
 * Secured STOMP transport for live session updates and private consultation messaging.
 */
@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    private final String allowedOrigin;
    private final RealtimeAccessPolicy access;

    public WebSocketConfig(@Value("${medichannel.cors.allowed-origin}") String allowedOrigin, RealtimeAccessPolicy access) {
        this.allowedOrigin = allowedOrigin;
        this.access = access;
    }

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        registry.addEndpoint("/ws")
                .setAllowedOrigins(allowedOrigin)
                .withSockJS();
    }

    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        registry.enableSimpleBroker("/topic", "/queue")
                .setHeartbeatValue(new long[] {10000, 10000}).setTaskScheduler(realtimeHeartbeats());
        registry.setApplicationDestinationPrefixes("/app");
        registry.setUserDestinationPrefix("/user");
    }

    @Override public void configureClientInboundChannel(ChannelRegistration registration) {
        // Authenticate CONNECT and allow only approved subscriptions and chat sends.
        registration.interceptors(access);
    }

    @Override public void configureClientOutboundChannel(ChannelRegistration registration) {
        // Recheck the connection and its recorded subscription before application delivery.
        registration.interceptors(new ChannelInterceptor() {
            @Override public Message<?> preSend(Message<?> message, MessageChannel channel) { return access.outbound(message); }
        });
    }

    @Override public void configureWebSocketTransport(WebSocketTransportRegistration registration) {
        // Transport limits are separate from the consultation's 1000-character message rule.
        registration.setMessageSizeLimit(16384).setSendBufferSizeLimit(524288).setSendTimeLimit(15000);
    }

    @Bean public ThreadPoolTaskScheduler realtimeHeartbeats() {
        ThreadPoolTaskScheduler scheduler = new ThreadPoolTaskScheduler();
        scheduler.setPoolSize(1);
        scheduler.setThreadNamePrefix("realtime-heartbeat-");
        scheduler.setDaemon(true);
        return scheduler;
    }
}
