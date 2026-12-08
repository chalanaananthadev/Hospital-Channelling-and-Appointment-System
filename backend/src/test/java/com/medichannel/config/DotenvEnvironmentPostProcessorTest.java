package com.medichannel.config;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.boot.SpringApplication;
import org.springframework.mock.env.MockEnvironment;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;

class DotenvEnvironmentPostProcessorTest {

    @Test
    @DisplayName("Parses .env lines preserving # in passwords, stripping quotes, export prefix, and UTF-8 BOM")
    void parsesEnvLinesSafely() {
        Map<String, String> parsed = DotenvEnvironmentPostProcessor.parseLines(List.of(
                "\uFEFF# comment",
                "",
                "export JWT_SECRET=\"my-secret-value-at-least-32-chars\"",
                "ADMIN_PASSWORD=AdminPassword#2026",
                "DATABASE_URL='jdbc:postgresql://localhost:5432/medichannel?sslmode=disable' # inline comment",
                "SEED_PASSWORD=DemoPassword#2026 # trailing comment"
        ));

        assertEquals("my-secret-value-at-least-32-chars", parsed.get("JWT_SECRET"));
        assertEquals("AdminPassword#2026", parsed.get("ADMIN_PASSWORD"));
        assertEquals("jdbc:postgresql://localhost:5432/medichannel?sslmode=disable", parsed.get("DATABASE_URL"));
        assertEquals("DemoPassword#2026", parsed.get("SEED_PASSWORD"));
    }

    @Test
    @DisplayName("Loads parent root .env when working directory is backend/ while OS/system properties keep higher priority")
    void loadsParentRootEnvAndRespectsPrecedence(@TempDir Path repoRoot) throws IOException {
        Path rootEnv = repoRoot.resolve(".env");
        Files.writeString(rootEnv, "JWT_SECRET=dotenv-secret-012345678901234567890123456789\nDATABASE_PASSWORD=pg-pass\n", StandardCharsets.UTF_8);

        Path backendDir = Files.createDirectory(repoRoot.resolve("backend"));

        MockEnvironment env = new MockEnvironment();
        env.setProperty("JWT_SECRET", "os-env-secret-012345678901234567890123456789");

        DotenvEnvironmentPostProcessor processor = new DotenvEnvironmentPostProcessor();
        processor.loadFromCandidates(env, DotenvEnvironmentPostProcessor.candidateFiles(backendDir));

        assertEquals("os-env-secret-012345678901234567890123456789", env.getProperty("JWT_SECRET"));
        assertEquals("pg-pass", env.getProperty("DATABASE_PASSWORD"));
    }

    @Test
    @DisplayName("Skips loading .env when active profile is test")
    void skipsUnderTestProfile(@TempDir Path tempDir) throws IOException {
        Files.writeString(tempDir.resolve(".env"), "JWT_SECRET=should-not-be-loaded\n", StandardCharsets.UTF_8);

        MockEnvironment env = new MockEnvironment();
        env.setActiveProfiles("test");

        String previousDir = System.getProperty("user.dir");
        try {
            System.setProperty("user.dir", tempDir.toString());
            new DotenvEnvironmentPostProcessor().postProcessEnvironment(env, new SpringApplication());
        } finally {
            if (previousDir != null) {
                System.setProperty("user.dir", previousDir);
            }
        }

        assertNull(env.getProperty("JWT_SECRET"));
        assertFalse(env.getPropertySources().contains(DotenvEnvironmentPostProcessor.PROPERTY_SOURCE_NAME));
    }
}
