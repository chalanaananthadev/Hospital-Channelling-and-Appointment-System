package com.medichannel.dto.analytics;

import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.UUID;

public record AnalyticsSummaryResponse(
        LocalDate fromDate,
        LocalDate toDate,
        long totalAppointments,
        long completedAppointments,
        long noShowAppointments,
        long cancelledAppointments,
        double noShowRatePercent,
        BigDecimal totalRevenue,
        BigDecimal pendingRevenue,
        long todaySessionsCount,
        long activeSessionsCount,
        List<TypeBreakdown> consultationTypeBreakdown,
        List<TopDoctorMetric> topDoctors,
        List<DailyTrend> dailyTrend,
        List<TodaySessionSummary> todaySessions
) {
    public record TypeBreakdown(
            SessionType type,
            long count,
            BigDecimal revenue
    ) {}

    public record TopDoctorMetric(
            UUID doctorId,
            String doctorName,
            String specialisationName,
            long totalAppointments,
            long completedAppointments,
            BigDecimal revenue,
            Double averageRating,
            long ratingCount
    ) {}

    public record DailyTrend(
            LocalDate date,
            long appointments,
            BigDecimal revenue
    ) {}

    public record TodaySessionSummary(
            UUID sessionId,
            String doctorName,
            String specialisationName,
            SessionType sessionType,
            LocalTime startTime,
            LocalTime endTime,
            String roomName,
            SessionStatus status,
            long totalBookings,
            int maxPatients,
            Integer nowServing,
            int numbersLeft,
            int delayMinutes
    ) {}
}
