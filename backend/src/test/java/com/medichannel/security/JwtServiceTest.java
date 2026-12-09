package com.medichannel.security;

import com.medichannel.entity.UserAccount;
import com.medichannel.enums.Role;
import io.jsonwebtoken.Claims;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class JwtServiceTest {

    private JwtService jwtService;
    private static final String TEST_SECRET = "superSecretKeyForJwtTokensThatIsAtLeast32BytesLong!";
    private static final long EXPIRATION_MS = 3600000; // 1 hour

    @BeforeEach
    void setUp() {
        jwtService = new JwtService(TEST_SECRET, EXPIRATION_MS);
    }

    @Test
    @DisplayName("Issues signed JWT with user ID and role, parses correctly")
    void testIssueAndParseToken() {
        UUID userId = UUID.randomUUID();
        UserAccount user = new UserAccount();
        user.setId(userId);
        user.setRole(Role.DOCTOR);

        String token = jwtService.issueToken(user);
        assertNotNull(token);

        Claims claims = jwtService.parse(token);
        assertEquals(userId.toString(), claims.getSubject());
        assertEquals("DOCTOR", claims.get("role"));
        assertEquals(userId, jwtService.extractUserId(token));
    }

    @Test
    @DisplayName("Startup fails fast if JWT_SECRET is blank, too short, or left as CHANGE_ME_ placeholder")
    void rejectsMissingPlaceholderOrShortSecret() {
        assertThrows(IllegalStateException.class, () -> new JwtService(null, EXPIRATION_MS));
        assertThrows(IllegalStateException.class, () -> new JwtService("   ", EXPIRATION_MS));
        IllegalStateException placeholderEx = assertThrows(
                IllegalStateException.class,
                () -> new JwtService("CHANGE_ME_base64_48_bytes_placeholder_example", EXPIRATION_MS)
        );
        assertTrue(placeholderEx.getMessage().contains("JWT_SECRET"));
        assertThrows(IllegalStateException.class, () -> new JwtService("too-short-secret", EXPIRATION_MS));
    }
}

