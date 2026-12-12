package com.medichannel.dto.analytics;

import java.time.LocalDate;
import java.util.List;

public record DoctorPerformanceResponse(
        LocalDate fromDate,
        LocalDate toDate,
        String rankingMethod,
        String ratingEligibility,
        List<AnalyticsSummaryResponse.TopDoctorMetric> doctors
) {}
