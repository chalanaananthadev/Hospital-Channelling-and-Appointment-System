package com.medichannel.realtime;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.Role;
import com.medichannel.security.AuthenticatedUser;
import com.medichannel.security.JwtService;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.method.annotation.AuthenticationPrincipalArgumentResolver;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

// Exercises the controller over HTTP with real JWT signing. The database and
// application security filter chain are deliberately outside this focused test.
class RealtimeTicketEndpointTest {
    private static final String SECRET = "TEST_ONLY_REALTIME_SIGNING_SECRET_NOT_FOR_PRODUCTION_123456";
    private static final String ENDPOINT = "/api/realtime/ticket";
    private final JwtService jwt = new JwtService(SECRET, 3_600_000);
    private final WebSocketTicketService tickets = new WebSocketTicketService(SECRET);
    private final ObjectMapper json = new ObjectMapper();
    private UserAccount user;
    private MockMvc mvc;

    @BeforeEach
    void setUp() {
        SecurityContextHolder.clearContext();
        user = new UserAccount();
        user.setId(UUID.randomUUID());
        user.setRole(Role.CUSTOMER);
        user.setActive(true);
        AuthenticatedUser actor = new AuthenticatedUser(user);
        SecurityContextHolder.getContext().setAuthentication(
                new UsernamePasswordAuthenticationToken(actor, null, actor.getAuthorities()));
        mvc = MockMvcBuilders.standaloneSetup(new RealtimeController(null, tickets, jwt))
                .setCustomArgumentResolvers(new AuthenticationPrincipalArgumentResolver())
                .build();
    }

    @AfterEach
    void clearAuthentication() {
        SecurityContextHolder.clearContext();
    }

    @Test
    void returnsVerifiableTicketForAuthenticatedUserWithoutExposingLoginToken() throws Exception {
        String loginToken = jwt.issueToken(user);
        String body = mvc.perform(post(ENDPOINT).header("Authorization", "Bearer " + loginToken))
                .andExpect(status().isOk())
                .andExpect(header().string("Cache-Control", "no-store"))
                .andExpect(content().contentTypeCompatibleWith("application/json"))
                .andReturn().getResponse().getContentAsString();
        JsonNode response = json.readTree(body);
        assertEquals(3, response.size());
        assertEquals(user.getId().toString(), response.get("userId").asText());
        String ticket = response.get("token").asText();
        assertNotEquals(loginToken, ticket);
        assertFalse(body.contains(loginToken));
        Claims claims = tickets.verify(ticket);
        assertEquals(user.getId().toString(), claims.getSubject());
        assertEquals("websocket", claims.get("purpose"));
        Instant loginExpiry = jwt.parse(loginToken).getExpiration().toInstant();
        assertEquals(loginExpiry, Instant.parse(response.get("loginExpiresAt").asText()));
        assertEquals(loginExpiry.toEpochMilli(), claims.get("loginExpiresAt", Long.class));
        assertTrue(claims.getExpiration().toInstant().isBefore(loginExpiry));
    }

    @Test
    void missingPrincipalIsForbidden() throws Exception {
        SecurityContextHolder.clearContext();
        rejected(post(ENDPOINT).header("Authorization", "Bearer " + jwt.issueToken(user)), 403);
    }

    @Test
    void requiredPasswordChangeIsForbidden() throws Exception {
        user.setMustChangePassword(true);
        rejected(post(ENDPOINT).header("Authorization", "Bearer " + jwt.issueToken(user)), 403);
    }

    @Test
    void missingAuthorizationIsUnauthorized() throws Exception {
        rejected(post(ENDPOINT), 401);
    }

    @Test
    void wrongAuthorizationSchemeIsUnauthorized() throws Exception {
        rejected(post(ENDPOINT).header("Authorization", "Basic value"), 401);
    }

    @Test
    void emptyBearerIsUnauthorized() throws Exception {
        rejected(post(ENDPOINT).header("Authorization", "Bearer "), 401);
    }

    @Test
    void malformedBearerIsUnauthorized() throws Exception {
        rejected(post(ENDPOINT).header("Authorization", "Bearer invalid-token"), 401);
    }

    @Test
    void expiredLoginIsUnauthorized() throws Exception {
        String expired = new JwtService(SECRET, -10_000).issueToken(user);
        rejected(post(ENDPOINT).header("Authorization", "Bearer " + expired), 401);
    }

    @Test
    void wrongSigningKeyIsUnauthorized() throws Exception {
        String wrongKey = new JwtService(SECRET + "other", 3_600_000).issueToken(user);
        rejected(post(ENDPOINT).header("Authorization", "Bearer " + wrongKey), 401);
    }

    @Test
    void differentUsersLoginTokenIsUnauthorized() throws Exception {
        UserAccount other = new UserAccount();
        other.setId(UUID.randomUUID());
        other.setRole(Role.DOCTOR);
        rejected(post(ENDPOINT).header("Authorization", "Bearer " + jwt.issueToken(other)), 401);
    }

    @Test
    void websocketTicketCannotBeUsedToRequestAnotherTicket() throws Exception {
        String ticket = tickets.issue(user.getId(), Instant.now().plusSeconds(3600));
        rejected(post(ENDPOINT).header("Authorization", "Bearer " + ticket), 401);
    }

    @Test
    void loginWithoutExpiryIsUnauthorized() throws Exception {
        String token = Jwts.builder().subject(user.getId().toString())
                .signWith(Keys.hmacShaKeyFor(SECRET.getBytes(StandardCharsets.UTF_8))).compact();
        rejected(post(ENDPOINT).header("Authorization", "Bearer " + token), 401);
    }

    @Test
    void getCannotIssueATicket() throws Exception {
        mvc.perform(get(ENDPOINT)).andExpect(status().isMethodNotAllowed());
    }

    private void rejected(MockHttpServletRequestBuilder request, int expectedStatus) throws Exception {
        mvc.perform(request).andExpect(status().is(expectedStatus))
                .andExpect(header().string("Cache-Control", "no-store"))
                .andExpect(content().string(""));
    }
}
