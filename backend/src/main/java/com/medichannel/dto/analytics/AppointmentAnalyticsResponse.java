package com.medichannel.dto.analytics;

import java.time.LocalDate;
import java.util.List;

public record AppointmentAnalyticsResponse(
        LocalDate fromDate,
        LocalDate toDate,
        long totalAppointments,
        long completedAppointments,
        long noShowAppointments,
        long cancelledAppointments,
        double noShowRatePercent,
        List<AnalyticsSummaryResponse.TypeBreakdown> consultationTypeBreakdown,
        List<AnalyticsSummaryResponse.DailyTrend> dailyTrend
) {}
