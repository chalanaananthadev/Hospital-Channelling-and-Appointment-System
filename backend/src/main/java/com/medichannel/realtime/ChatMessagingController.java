package com.medichannel.realtime;

import com.medichannel.exception.ApiException;
import com.medichannel.security.AuthenticatedUser;
import jakarta.validation.Valid;
import org.springframework.messaging.handler.annotation.*;
import org.springframework.messaging.simp.annotation.SendToUser;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Controller;
import java.security.Principal;
import java.util.*;

@Controller
public class ChatMessagingController {
    private final ChatService chat;
    public ChatMessagingController(ChatService chat) { this.chat = chat; }

    @MessageMapping("/chat/{appointmentId}/send")
    public void send(@DestinationVariable UUID appointmentId, @Valid RealtimeModels.SendChat request, Principal principal) {
        chat.send(appointmentId, user(principal).getUser(), request);
    }

    @MessageMapping("/chat/{appointmentId}/typing")
    public void typing(@DestinationVariable UUID appointmentId, RealtimeModels.Typing request, Principal principal) {
        chat.typing(appointmentId, user(principal).getUser(), request.typing());
    }

    @MessageExceptionHandler
    @SendToUser(value = "/queue/errors", broadcast = false)
    public RealtimeModels.ChatError error(Exception exception, org.springframework.messaging.Message<?> frame) {
        UUID appointmentId=null; String clientId=null;
        try {
            String destination=org.springframework.messaging.simp.SimpMessageHeaderAccessor.getDestination(frame.getHeaders());
            appointmentId=UUID.fromString(destination.split("/")[3]);
            Object payload=frame.getPayload();
            var json=new com.fasterxml.jackson.databind.ObjectMapper().readTree(payload instanceof byte[] b ? b : payload.toString().getBytes(java.nio.charset.StandardCharsets.UTF_8));
            clientId=UUID.fromString(json.path("clientId").asText()).toString();
        } catch(RuntimeException | java.io.IOException ignored) {}
        return new RealtimeModels.ChatError(appointmentId,clientId,exception instanceof ApiException ? exception.getMessage() : "Unable to send this message. Check the consultation state and try again.");
    }

    private AuthenticatedUser user(Principal principal) {
        return (AuthenticatedUser) ((UsernamePasswordAuthenticationToken) principal).getPrincipal();
    }
}
