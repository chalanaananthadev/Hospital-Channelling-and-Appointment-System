package com.medichannel.realtime;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Date;
import java.util.UUID;

/** A separate signing key prevents connection tickets from being used as REST access tokens. */
@Service
public class WebSocketTicketService {
    private final SecretKey key;

    public WebSocketTicketService(@Value("${medichannel.jwt.secret}") String secret) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
            key = Keys.hmacShaKeyFor(mac.doFinal("medichannel-websocket-v1".getBytes(StandardCharsets.UTF_8)));
        } catch (Exception ex) {
            throw new IllegalStateException("Unable to initialize WebSocket ticket signing", ex);
        }
    }

    public String issue(UUID userId, Instant loginExpiresAt) {
        Instant now = Instant.now();
        Instant connectBy = now.plusSeconds(120).isBefore(loginExpiresAt) ? now.plusSeconds(120) : loginExpiresAt;
        return Jwts.builder().subject(userId.toString()).claim("purpose", "websocket")
                .claim("loginExpiresAt", loginExpiresAt.toEpochMilli()).issuedAt(Date.from(now))
                .expiration(Date.from(connectBy)).signWith(key).compact();
    }

    public Claims verify(String token) {
        Claims claims = Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload();
        if (!"websocket".equals(claims.get("purpose"))) {
            throw new IllegalArgumentException("Invalid WebSocket ticket purpose");
        }
        return claims;
    }
}
