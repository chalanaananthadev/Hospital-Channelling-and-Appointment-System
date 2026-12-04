package com.medichannel.realtime;

import com.medichannel.enums.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.UUID;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonInclude;

public final class RealtimeModels {
    private RealtimeModels() {}

    // Public messages contain tracking values only. Never send a JPA entity or internal event.
    @JsonInclude(JsonInclude.Include.ALWAYS)
    public record SessionUpdate(UUID sessionId, Integer nowServing, int numbersLeft,
            int delayMinutes, SessionStatus status,
            @JsonFormat(shape = JsonFormat.Shape.STRING) Instant timestamp) {}
    @JsonInclude(JsonInclude.Include.ALWAYS)
    public record MonitorSession(UUID sessionId, String doctorName, String specialisationName,
            LocalDate sessionDate, LocalTime startTime, SessionType sessionType, String roomName,
            Integer nowServing, long waiting, int numbersLeft, int delayMinutes, SessionStatus status) {}
    @JsonInclude(JsonInclude.Include.ALWAYS)
    public record Notification(UUID id, NotificationType type, String title, String body,
            boolean read, UUID sessionId, UUID appointmentId,
            @JsonFormat(shape = JsonFormat.Shape.STRING) Instant createdAt) {}
    public record NotificationPage(List<Notification> items, long unreadCount) {}
    public record NotificationChange(UUID id, String kind) {}
    @JsonInclude(JsonInclude.Include.ALWAYS)
    public record ChatMessage(UUID id, UUID appointmentId, UUID senderId, String senderName,
            String body, @JsonFormat(shape = JsonFormat.Shape.STRING) Instant createdAt, String clientId) {}
    @JsonInclude(JsonInclude.Include.ALWAYS)
    public record ChatHistory(UUID appointmentId, UUID sessionId, int appointmentNumber,
            String doctorName, String patientName, AppointmentStatus status, boolean readOnly,
            List<ChatMessage> messages, boolean hasMore, String nextCursor) {}
    public record SendChat(@NotBlank @Size(max = 1000) String body,
            @NotBlank @jakarta.validation.constraints.Pattern(regexp = "[0-9a-fA-F-]{36}") String clientId) {}
    public record Typing(boolean typing) {}
    @JsonInclude(JsonInclude.Include.ALWAYS)
    public record ChatState(UUID appointmentId, String kind, UUID senderId, boolean typing) {}
    @JsonInclude(JsonInclude.Include.ALWAYS)
    public record ChatError(UUID appointmentId, String clientId, String message) {}
}
