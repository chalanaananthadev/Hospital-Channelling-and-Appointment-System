package com.medichannel.config;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.env.EnvironmentPostProcessor;
import org.springframework.core.Ordered;
import org.springframework.core.env.ConfigurableEnvironment;
import org.springframework.core.env.MapPropertySource;
import org.springframework.core.env.Profiles;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Loads local .env configuration files at lowest precedence so developers can run
 * the backend from the repository root, backend/, or any IDE without manual shell exports.
 * OS environment variables, JVM -D properties, and test profiles always take precedence.
 */
public class DotenvEnvironmentPostProcessor implements EnvironmentPostProcessor, Ordered {

    public static final String PROPERTY_SOURCE_NAME = "medichannelDotenv";
    private static final String ENABLED_PROPERTY = "medichannel.dotenv.enabled";

    @Override
    public int getOrder() {
        return Ordered.LOWEST_PRECEDENCE;
    }

    @Override
    public void postProcessEnvironment(ConfigurableEnvironment environment, SpringApplication application) {
        if ("false".equalsIgnoreCase(environment.getProperty(ENABLED_PROPERTY))) {
            return;
        }
        if (environment.acceptsProfiles(Profiles.of("test"))) {
            return;
        }

        Path workingDir = Path.of(System.getProperty("user.dir", ".")).toAbsolutePath().normalize();
        loadFromCandidates(environment, candidateFiles(workingDir));
    }

    void loadFromCandidates(ConfigurableEnvironment environment, List<Path> candidates) {
        Map<String, Object> loaded = new LinkedHashMap<>();
        for (Path candidate : candidates) {
            if (candidate != null && Files.isRegularFile(candidate) && Files.isReadable(candidate)) {
                parseEnvFile(candidate).forEach(loaded::putIfAbsent);
            }
        }
        if (!loaded.isEmpty()) {
            environment.getPropertySources().addLast(new MapPropertySource(PROPERTY_SOURCE_NAME, loaded));
        }
    }

    static List<Path> candidateFiles(Path workingDir) {
        List<Path> candidates = new ArrayList<>();
        if (workingDir == null) {
            return candidates;
        }
        Path normalized = workingDir.toAbsolutePath().normalize();
        candidates.add(normalized.resolve(".env"));
        candidates.add(normalized.resolve("backend").resolve(".env"));
        Path parent = normalized.getParent();
        if (parent != null) {
            candidates.add(parent.resolve(".env"));
            Path grandParent = parent.getParent();
            if (grandParent != null) {
                candidates.add(grandParent.resolve(".env"));
            }
        }
        return candidates;
    }

    static Map<String, String> parseEnvFile(Path file) {
        try {
            List<String> lines = Files.readAllLines(file, StandardCharsets.UTF_8);
            return parseLines(lines);
        } catch (IOException ex) {
            throw new IllegalStateException("Unable to read environment file: " + file, ex);
        }
    }

    static Map<String, String> parseLines(List<String> lines) {
        Map<String, String> values = new LinkedHashMap<>();
        for (int i = 0; i < lines.size(); i++) {
            String line = lines.get(i);
            if (i == 0 && !line.isEmpty() && line.charAt(0) == '\uFEFF') {
                line = line.substring(1);
            }
            String trimmed = line.trim();
            if (trimmed.isEmpty() || trimmed.startsWith("#")) {
                continue;
            }
            if (trimmed.startsWith("export ")) {
                trimmed = trimmed.substring("export ".length()).trim();
            }
            int equalsIndex = trimmed.indexOf('=');
            if (equalsIndex <= 0) {
                continue;
            }
            String key = trimmed.substring(0, equalsIndex).trim();
            if (key.isEmpty() || key.startsWith("#")) {
                continue;
            }
            String rawValue = trimmed.substring(equalsIndex + 1);
            values.put(key, parseValue(rawValue));
        }
        return values;
    }

    static String parseValue(String rawValue) {
        if (rawValue == null) {
            return "";
        }
        String value = rawValue.stripLeading();
        if (value.isEmpty()) {
            return "";
        }
        char first = value.charAt(0);
        if (first == '"' || first == '\'') {
            StringBuilder sb = new StringBuilder();
            boolean escaped = false;
            for (int i = 1; i < value.length(); i++) {
                char ch = value.charAt(i);
                if (escaped) {
                    if (ch == 'n') {
                        sb.append('\n');
                    } else if (ch == 'r') {
                        sb.append('\r');
                    } else {
                        sb.append(ch);
                    }
                    escaped = false;
                } else if (first == '"' && ch == '\\') {
                    escaped = true;
                } else if (ch == first) {
                    return sb.toString();
                } else {
                    sb.append(ch);
                }
            }
            return sb.toString();
        }

        // Unquoted value: only strip '#' comments when preceded by whitespace so passwords like StrongP@ss#1 stay intact.
        for (int i = 0; i < value.length(); i++) {
            if (value.charAt(i) == '#' && (i == 0 || Character.isWhitespace(value.charAt(i - 1)))) {
                return value.substring(0, i).trim();
            }
        }
        return value.trim();
    }
}
