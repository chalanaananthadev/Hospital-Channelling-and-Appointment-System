package com.medichannel.realtime;

import com.medichannel.entity.UserAccount;
import com.medichannel.enums.Role;
import com.medichannel.security.JwtService;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.JwtException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.time.Instant;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

class WebSocketTicketServiceTest {
    private static final String SECRET = "TEST_ONLY_REALTIME_SIGNING_SECRET_NOT_FOR_PRODUCTION_123456";
    private final UUID userId = UUID.randomUUID();
    private WebSocketTicketService tickets;

    @BeforeEach
    void setup() {
        tickets = new WebSocketTicketService(SECRET);
    }

    @Test
    void validTicketPreservesIdentityPurposeAndOriginalLoginExpiry() {
        Instant loginExpiresAt = Instant.now().plusSeconds(3600);

        Claims claims = tickets.verify(tickets.issue(userId, loginExpiresAt));

        assertEquals(userId.toString(), claims.getSubject());
        assertEquals("websocket", claims.get("purpose"));
        assertEquals(loginExpiresAt.toEpochMilli(), ((Number) claims.get("loginExpiresAt")).longValue());
    }

    @Test
    void connectingTicketExpiresTwoMinutesAfterIssueWhenLoginLastsLonger() {
        Claims claims = tickets.verify(tickets.issue(userId, Instant.now().plusSeconds(3600)));

        // JWT numeric dates have whole-second precision; both dates originate from the same Instant.
        assertEquals(120_000L, claims.getExpiration().getTime() - claims.getIssuedAt().getTime());
    }

    @Test
    void ticketNeverOutlivesAnEarlierLoginExpiry() {
        Instant loginExpiresAt = Instant.now().plusSeconds(30);

        Claims claims = tickets.verify(tickets.issue(userId, loginExpiresAt));

        assertEquals(loginExpiresAt.getEpochSecond(), claims.getExpiration().toInstant().getEpochSecond());
        assertFalse(claims.getExpiration().toInstant().isAfter(loginExpiresAt));
    }

    @Test
    void expiredTicketIsRejected() {
        String expiredTicket = tickets.issue(userId, Instant.now().minusSeconds(10));

        assertThrows(ExpiredJwtException.class, () -> tickets.verify(expiredTicket));
    }

    @Test
    void tamperedSignatureIsRejected() {
        String token = tickets.issue(userId, Instant.now().plusSeconds(3600));
        int signatureStart = token.lastIndexOf('.') + 1;
        char replacement = token.charAt(signatureStart) == 'A' ? 'B' : 'A';
        String tampered = token.substring(0, signatureStart) + replacement + token.substring(signatureStart + 1);

        assertThrows(JwtException.class, () -> tickets.verify(tampered));
    }

    @Test
    void ordinaryLoginTokenCannotBeUsedAsAConnectionTicket() {
        JwtService loginTokens = new JwtService(SECRET, 3_600_000L);
        UserAccount user = new UserAccount();
        user.setId(userId);
        user.setRole(Role.DOCTOR);
        String loginToken = loginTokens.issueToken(user);

        assertThrows(JwtException.class, () -> tickets.verify(loginToken));
    }

    @Test
    void connectionTicketCannotBeUsedAsARestLoginToken() {
        JwtService loginTokens = new JwtService(SECRET, 3_600_000L);
        String ticket = tickets.issue(userId, Instant.now().plusSeconds(3600));

        assertThrows(JwtException.class, () -> loginTokens.extractUserId(ticket));
    }

    @Test
    void anotherSigningConfigurationCannotVerifyTheTicket() {
        String ticket = tickets.issue(userId, Instant.now().plusSeconds(3600));
        WebSocketTicketService otherDeployment = new WebSocketTicketService(SECRET + "different");

        assertThrows(JwtException.class, () -> otherDeployment.verify(ticket));
    }
}
