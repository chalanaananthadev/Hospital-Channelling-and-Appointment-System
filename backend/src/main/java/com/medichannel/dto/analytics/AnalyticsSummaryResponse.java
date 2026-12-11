package com.medichannel.dto.analytics;

import com.medichannel.enums.SessionType;

import java.math.BigDecimal;
import java.time.LocalDate;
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
        List<TypeBreakdown> consultationTypeBreakdown,
        List<TopDoctorMetric> topDoctors,
        List<DailyTrend> dailyTrend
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
            BigDecimal revenue
    ) {}

    public record DailyTrend(
            LocalDate date,
            long appointments,
            BigDecimal revenue
    ) {}
}
