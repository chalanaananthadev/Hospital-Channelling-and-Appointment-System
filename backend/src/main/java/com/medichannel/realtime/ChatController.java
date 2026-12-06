package com.medichannel.realtime;
import com.medichannel.security.AuthenticatedUser;
import org.springframework.http.*;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;
@RestController
@RequestMapping("/api/realtime/chat")
public class ChatController {
    private final ChatService chat;
    public ChatController(ChatService chat) { this.chat=chat; }
    @GetMapping("/{id}")
    public ResponseEntity<?> history(@PathVariable UUID id,@RequestParam(required=false) String cursor,
            @AuthenticationPrincipal AuthenticatedUser actor) {
        if(actor==null || actor.getUser().isMustChangePassword()) throw new AccessDeniedException("Chat access denied");
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(chat.history(id,actor.getUser(),cursor));
    }
}
