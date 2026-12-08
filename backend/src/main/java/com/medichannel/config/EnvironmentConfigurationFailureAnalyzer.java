package com.medichannel.config;

import org.springframework.boot.diagnostics.AbstractFailureAnalyzer;
import org.springframework.boot.diagnostics.FailureAnalysis;

import java.nio.file.Path;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Turns cryptic Spring placeholder / security startup failures into a clear developer setup guide.
 */
public class EnvironmentConfigurationFailureAnalyzer extends AbstractFailureAnalyzer<Throwable> {

    private static final Pattern PLACEHOLDER_PATTERN =
            Pattern.compile("Could not resolve placeholder '([^']+)'");

    private static final List<String> KNOWN_ENV_KEYS = List.of(
            "JWT_SECRET",
            "AES_256_KEY",
            "HMAC_SHA256_KEY",
            "DATABASE_PASSWORD",
            "ADMIN_PASSWORD",
            "SEED_PASSWORD"
    );

    @Override
    protected FailureAnalysis analyze(Throwable rootFailure, Throwable cause) {
        for (Throwable current = cause; current != null; current = current.getCause()) {
            String message = current.getMessage();
            if (message == null || message.isBlank()) {
                continue;
            }
            Matcher matcher = PLACEHOLDER_PATTERN.matcher(message);
            if (matcher.find()) {
                String missingVar = matcher.group(1);
                return buildAnalysis(
                        "Required environment variable '" + missingVar + "' is not configured.",
                        current
                );
            }
            for (String key : KNOWN_ENV_KEYS) {
                if (message.contains(key)) {
                    return buildAnalysis(message, current);
                }
            }
        }
        return null;
    }

    private FailureAnalysis buildAnalysis(String description, Throwable cause) {
        Path workingDir = Path.of(System.getProperty("user.dir", ".")).toAbsolutePath().normalize();
        String searchedLocations = String.join(", ",
                workingDir.resolve(".env").toString(),
                workingDir.resolve("backend").resolve(".env").toString(),
                workingDir.getParent() != null ? workingDir.getParent().resolve(".env").toString() : ""
        );

        String action = String.join(System.lineSeparator(),
                "1. From the repository root, run the setup script to generate a valid local .env:",
                "   - Windows PowerShell: .\\scripts\\setup-env.ps1",
                "   - macOS / Linux / Git Bash: ./scripts/setup-env.sh",
                "2. Or manually copy '.env.example' to '.env' in the repository root and replace all 'CHANGE_ME_*' values.",
                "   Required variables: DATABASE_PASSWORD, JWT_SECRET, AES_256_KEY, HMAC_SHA256_KEY, ADMIN_PASSWORD",
                "   (and SEED_PASSWORD when SEED_DEMO=true).",
                "3. Restart the backend (Spring Boot loads .env automatically from: " + searchedLocations + ")."
        );
        return new FailureAnalysis(description, action, cause);
    }
}
