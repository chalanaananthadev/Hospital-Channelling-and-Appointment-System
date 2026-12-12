package com.medichannel.controller;

import com.medichannel.dto.analytics.AnalyticsSummaryResponse;
import com.medichannel.dto.analytics.AppointmentAnalyticsResponse;
import com.medichannel.dto.analytics.DoctorPerformanceResponse;
import com.medichannel.dto.analytics.RevenueAnalyticsResponse;
import com.medichannel.service.AnalyticsService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/manager/analytics")
@PreAuthorize("hasRole('MANAGER')")
public class ManagerAnalyticsController {

    private final AnalyticsService analyticsService;

    public ManagerAnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping("/summary")
    public ResponseEntity<AnalyticsSummaryResponse> getSummary(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to
    ) {
        return noStore(analyticsService.getSummary(from, to));
    }

    @GetMapping("/appointments")
    public ResponseEntity<AppointmentAnalyticsResponse> getAppointments(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to
    ) {
        return noStore(analyticsService.getAppointmentAnalytics(from, to));
    }

    @GetMapping("/revenue")
    public ResponseEntity<RevenueAnalyticsResponse> getRevenue(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to
    ) {
        return noStore(analyticsService.getRevenueAnalytics(from, to));
    }

    @GetMapping("/doctors")
    public ResponseEntity<DoctorPerformanceResponse> getDoctors(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to
    ) {
        return noStore(analyticsService.getDoctorPerformance(from, to));
    }

    private static <T> ResponseEntity<T> noStore(T body) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(body);
    }
}
