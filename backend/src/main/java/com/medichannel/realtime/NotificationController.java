package com.medichannel.realtime;

import com.medichannel.security.AuthenticatedUser;
import org.springframework.http.*;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/realtime/notifications")
public class NotificationController {
    private final NotificationService notifications;
    public NotificationController(NotificationService notifications) { this.notifications = notifications; }
    @GetMapping
    public ResponseEntity<?> list(@AuthenticationPrincipal AuthenticatedUser actor) {
        check(actor);
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(notifications.list(actor.getId()));
    }
    @PatchMapping("/{id}/read")
    public ResponseEntity<Void> read(@PathVariable UUID id, @AuthenticationPrincipal AuthenticatedUser actor) {
        check(actor); notifications.markRead(id, actor.getId());
        return ResponseEntity.noContent().cacheControl(CacheControl.noStore()).build();
    }
    private void check(AuthenticatedUser actor) {
        if (actor == null || actor.getUser().isMustChangePassword()) throw new AccessDeniedException("Notification access denied");
    }
}
