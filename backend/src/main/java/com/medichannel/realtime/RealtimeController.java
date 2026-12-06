package com.medichannel.realtime;

import com.medichannel.security.*;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.*;
import java.util.*;

@RestController
public class RealtimeController {
    private final RealtimeService realtime;
    private final WebSocketTicketService tickets;
    private final JwtService jwt;

    public RealtimeController(RealtimeService realtime, WebSocketTicketService tickets, JwtService jwt) {
        this.realtime = realtime; this.tickets = tickets; this.jwt = jwt;
    }

    @PostMapping("/api/realtime/ticket")
    public ResponseEntity<?> ticket(@AuthenticationPrincipal AuthenticatedUser actor, HttpServletRequest request) {
        if (actor == null || actor.getUser().isMustChangePassword())
            return ResponseEntity.status(403).cacheControl(CacheControl.noStore()).build();
        String authorization = request.getHeader("Authorization");
        if (authorization == null || !authorization.startsWith("Bearer "))
            return ResponseEntity.status(401).cacheControl(CacheControl.noStore()).build();
        try {
            Claims claims = jwt.parse(authorization.substring(7));
            if (!actor.getId().toString().equals(claims.getSubject()) || claims.getExpiration() == null)
                return ResponseEntity.status(401).cacheControl(CacheControl.noStore()).build();
            Instant expires = claims.getExpiration().toInstant();
            return noStore(Map.of("token", tickets.issue(actor.getId(), expires),
                    "userId", actor.getId(), "loginExpiresAt", expires.toString()));
        } catch (JwtException | IllegalArgumentException ex) {
            return ResponseEntity.status(401).cacheControl(CacheControl.noStore()).build();
        }
    }

    @GetMapping("/api/public/realtime/sessions/{sessionId}")
    public ResponseEntity<?> snapshot(@PathVariable UUID sessionId) { return noStore(realtime.snapshot(sessionId)); }

    @GetMapping("/api/manager/realtime/sessions")
    @PreAuthorize("hasAnyRole('MANAGER','ADMIN')")
    public ResponseEntity<?> monitor(@RequestParam(required = false) LocalDate date) {
        return noStore(realtime.monitor(date == null ? LocalDate.now(ZoneId.of("Asia/Colombo")) : date));
    }

    private ResponseEntity<?> noStore(Object value) { return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(value); }
}
