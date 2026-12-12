package com.medichannel.service;

import com.medichannel.dto.analytics.AnalyticsSummaryResponse;
import com.medichannel.entity.Doctor;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.AppointmentRepository;
import com.medichannel.repository.DoctorRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    private static final ZoneId COLOMBO_ZONE = ZoneId.of("Asia/Colombo");

    private final AppointmentRepository appointmentRepository;
    private final DoctorRepository doctorRepository;

    public AnalyticsService(
            AppointmentRepository appointmentRepository,
            DoctorRepository doctorRepository
    ) {
        this.appointmentRepository = appointmentRepository;
        this.doctorRepository = doctorRepository;
    }

    @Transactional(readOnly = true)
    public AnalyticsSummaryResponse getSummary(LocalDate from, LocalDate to) {
        LocalDate today = LocalDate.now(COLOMBO_ZONE);
        LocalDate toDate = (to != null) ? to : today;
        LocalDate fromDate = (from != null) ? from : toDate.minusDays(29);

        if (fromDate.isAfter(toDate)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "'from' date cannot be after 'to' date");
        }

        AppointmentRepository.OverallMetricsProjection overall =
                appointmentRepository.getOverallAnalytics(fromDate, toDate);

        long total = overall != null ? overall.getTotalAppointments() : 0L;
        long completed = overall != null ? overall.getCompletedAppointments() : 0L;
        long noShow = overall != null ? overall.getNoShowAppointments() : 0L;
        long cancelled = overall != null ? overall.getCancelledAppointments() : 0L;
        BigDecimal totalRevenue = (overall != null && overall.getTotalRevenue() != null)
                ? overall.getTotalRevenue()
                : BigDecimal.ZERO;
        BigDecimal pendingRevenue = (overall != null && overall.getPendingRevenue() != null)
                ? overall.getPendingRevenue()
                : BigDecimal.ZERO;

        long nonCancelled = total - cancelled;
        double noShowRate = nonCancelled == 0
                ? 0.0
                : BigDecimal.valueOf((noShow * 100.0) / nonCancelled)
                .setScale(1, RoundingMode.HALF_UP)
                .doubleValue();

        List<AnalyticsSummaryResponse.TypeBreakdown> typeBreakdown =
                appointmentRepository.getConsultationTypeBreakdown(fromDate, toDate).stream()
                        .map(row -> new AnalyticsSummaryResponse.TypeBreakdown(
                                row.getType(),
                                row.getCount(),
                                row.getRevenue() != null ? row.getRevenue() : BigDecimal.ZERO
                        ))
                        .toList();

        List<AppointmentRepository.TopDoctorProjection> rawTopDoctors =
                appointmentRepository.getTopDoctorAnalytics(fromDate, toDate, PageRequest.of(0, 5));

        Map<UUID, Doctor> doctorMap = rawTopDoctors.isEmpty()
                ? Map.of()
                : doctorRepository.findAllByOrderByCreatedAtDesc().stream()
                .collect(Collectors.toMap(Doctor::getId, Function.identity()));

        List<AnalyticsSummaryResponse.TopDoctorMetric> topDoctors = rawTopDoctors.stream()
                .map(row -> {
                    Doctor doc = doctorMap.get(row.getDoctorId());
                    String name = (doc != null) ? doc.getUser().getFullName() : "Unknown Doctor";
                    String spec = (doc != null) ? doc.getSpecialisation().getName() : "—";
                    return new AnalyticsSummaryResponse.TopDoctorMetric(
                            row.getDoctorId(),
                            name,
                            spec,
                            row.getTotalAppointments(),
                            row.getCompletedAppointments(),
                            row.getRevenue() != null ? row.getRevenue() : BigDecimal.ZERO
                    );
                })
                .toList();

        List<AnalyticsSummaryResponse.DailyTrend> dailyTrend =
                appointmentRepository.getDailyTrend(fromDate, toDate).stream()
                        .map(row -> new AnalyticsSummaryResponse.DailyTrend(
                                row.getDate(),
                                row.getAppointments(),
                                row.getRevenue() != null ? row.getRevenue() : BigDecimal.ZERO
                        ))
                        .toList();

        return new AnalyticsSummaryResponse(
                fromDate,
                toDate,
                total,
                completed,
                noShow,
                cancelled,
                noShowRate,
                totalRevenue,
                pendingRevenue,
                typeBreakdown,
                topDoctors,
                dailyTrend
        );
    }
}
