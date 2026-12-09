package com.medichannel.config;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.boot.diagnostics.FailureAnalysis;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

class EnvironmentConfigurationFailureAnalyzerTest {

    private final EnvironmentConfigurationFailureAnalyzer analyzer = new EnvironmentConfigurationFailureAnalyzer();

    @Test
    @DisplayName("Explains unresolved JWT_SECRET placeholder with clear setup steps")
    void analyzesUnresolvedJwtPlaceholder() {
        RuntimeException failure = new RuntimeException(
                "Error creating bean with name 'jwtService'",
                new IllegalArgumentException("Could not resolve placeholder 'JWT_SECRET' in value \"${JWT_SECRET}\"")
        );

        FailureAnalysis analysis = analyzer.analyze(failure);
        assertNotNull(analysis);
        assertTrue(analysis.getDescription().contains("JWT_SECRET"));
        assertTrue(analysis.getAction().contains("setup-env"));
        assertTrue(analysis.getAction().contains(".env.example"));
    }

    @Test
    @DisplayName("Ignores unrelated startup exceptions")
    void ignoresUnrelatedExceptions() {
        assertNull(analyzer.analyze(new IllegalStateException("Some unrelated port conflict")));
    }
}
