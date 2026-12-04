package com.medichannel.realtime;

import com.medichannel.enums.*;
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
}
