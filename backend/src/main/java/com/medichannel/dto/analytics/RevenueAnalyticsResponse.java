package com.medichannel.dto.analytics;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public record RevenueAnalyticsResponse(
        LocalDate fromDate,
        LocalDate toDate,
        BigDecimal collectedRevenue,
        BigDecimal pendingRevenue,
        List<AnalyticsSummaryResponse.TypeBreakdown> revenueByType,
        List<DailyRevenuePoint> dailyRevenue
) {
    public record DailyRevenuePoint(
            LocalDate date,
            BigDecimal collectedRevenue,
            BigDecimal pendingRevenue
    ) {}
}
