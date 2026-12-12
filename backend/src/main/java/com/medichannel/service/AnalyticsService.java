package com.medichannel.service;

import com.medichannel.dto.analytics.AnalyticsSummaryResponse;
import com.medichannel.dto.analytics.AppointmentAnalyticsResponse;
import com.medichannel.dto.analytics.DoctorPerformanceResponse;
import com.medichannel.dto.analytics.RevenueAnalyticsResponse;
import com.medichannel.entity.ChannelSession;
import com.medichannel.entity.Doctor;
import com.medichannel.enums.SessionStatus;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.AppointmentRepository;
import com.medichannel.repository.ChannelSessionRepository;
import com.medichannel.repository.DoctorRepository;
import com.medichannel.repository.FeedbackRepository;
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

/**
 * Hospital operational and financial analytics service.
 *
 * <p>Metric definitions (Asia/Colombo date boundaries on {@code sessions.session_date}):
 * <ul>
 *   <li><b>Appointment counts:</b> Scoped to sessions in {@code [fromDate, toDate]}.</li>
 *   <li><b>No-show rate:</b> {@code noShowAppointments / (totalAppointments - cancelledAppointments) * 100}, rounded to 1 decimal place (0.0 when denominator is 0).</li>
 *   <li><b>Collected revenue:</b> Sum of {@code session.fee} for non-cancelled appointments with {@code paymentStatus == PAID}.</li>
 *   <li><b>Pending revenue:</b> Sum of {@code session.fee} for non-cancelled appointments with {@code paymentStatus == PENDING}.</li>
 *   <li><b>Doctor ranking:</b> Top 10 doctors ordered by completed appointments (desc), active bookings (desc), collected revenue (desc).</li>
 *   <li><b>Doctor average rating:</b> Mean of {@code APPROVED} patient ratings (1–5) per doctor; {@code null} when {@code ratingCount == 0}.</li>
 * </ul>
 */
@Service
public class AnalyticsService {

    private static final ZoneId COLOMBO_ZONE = ZoneId.of("Asia/Colombo");
    private static final int TOP_DOCTOR_LIMIT = 10;
    private static final List<SessionStatus> ACTIVE_SESSION_STATUSES = List.of(
            SessionStatus.OPEN,
            SessionStatus.IN_PROGRESS
    );

    private final AppointmentRepository appointmentRepository;
    private final DoctorRepository doctorRepository;
    private final ChannelSessionRepository sessionRepository;
    private final FeedbackRepository feedbackRepository;

    public AnalyticsService(
            AppointmentRepository appointmentRepository,
            DoctorRepository doctorRepository,
            ChannelSessionRepository sessionRepository,
            FeedbackRepository feedbackRepository
    ) {
        this.appointmentRepository = appointmentRepository;
        this.doctorRepository = doctorRepository;
        this.sessionRepository = sessionRepository;
        this.feedbackRepository = feedbackRepository;
    }

    @Transactional(readOnly = true)
    public AnalyticsSummaryResponse getSummary(LocalDate from, LocalDate to) {
        DateRange range = resolveRange(from, to);
        LocalDate today = LocalDate.now(COLOMBO_ZONE);

        OverallSnapshot overall = readOverall(range.fromDate(), range.toDate());
        List<AnalyticsSummaryResponse.TypeBreakdown> typeBreakdown = readTypeBreakdown(range.fromDate(), range.toDate());
        List<AnalyticsSummaryResponse.TopDoctorMetric> topDoctors = readTopDoctors(range.fromDate(), range.toDate());
        List<AnalyticsSummaryResponse.DailyTrend> dailyTrend = readDailyTrend(range.fromDate(), range.toDate());

        long todaySessionsCount = sessionRepository.countBySessionDateAndStatusNot(today, SessionStatus.CANCELLED);
        long activeSessionsCount = sessionRepository.countBySessionDateAndStatusIn(today, ACTIVE_SESSION_STATUSES);
        List<AnalyticsSummaryResponse.TodaySessionSummary> todaySessions = readTodaySessions(today);

        return new AnalyticsSummaryResponse(
                range.fromDate(),
                range.toDate(),
                overall.total(),
                overall.completed(),
                overall.noShow(),
                overall.cancelled(),
                overall.noShowRate(),
                overall.totalRevenue(),
                overall.pendingRevenue(),
                todaySessionsCount,
                activeSessionsCount,
                typeBreakdown,
                topDoctors,
                dailyTrend,
                todaySessions
        );
    }

    @Transactional(readOnly = true)
    public AppointmentAnalyticsResponse getAppointmentAnalytics(LocalDate from, LocalDate to) {
        DateRange range = resolveRange(from, to);
        OverallSnapshot overall = readOverall(range.fromDate(), range.toDate());
        return new AppointmentAnalyticsResponse(
                range.fromDate(),
                range.toDate(),
                overall.total(),
                overall.completed(),
                overall.noShow(),
                overall.cancelled(),
                overall.noShowRate(),
                readTypeBreakdown(range.fromDate(), range.toDate()),
                readDailyTrend(range.fromDate(), range.toDate())
        );
    }

    @Transactional(readOnly = true)
    public RevenueAnalyticsResponse getRevenueAnalytics(LocalDate from, LocalDate to) {
        DateRange range = resolveRange(from, to);
        OverallSnapshot overall = readOverall(range.fromDate(), range.toDate());
        List<RevenueAnalyticsResponse.DailyRevenuePoint> dailyRevenue = appointmentRepository
                .getDailyTrend(range.fromDate(), range.toDate())
                .stream()
                .map(row -> new RevenueAnalyticsResponse.DailyRevenuePoint(
                        row.getDate(),
                        nonNullAmount(row.getRevenue()),
                        nonNullAmount(row.getPendingRevenue())
                ))
                .toList();

        return new RevenueAnalyticsResponse(
                range.fromDate(),
                range.toDate(),
                overall.totalRevenue(),
                overall.pendingRevenue(),
                readTypeBreakdown(range.fromDate(), range.toDate()),
                dailyRevenue
        );
    }

    @Transactional(readOnly = true)
    public DoctorPerformanceResponse getDoctorPerformance(LocalDate from, LocalDate to) {
        DateRange range = resolveRange(from, to);
        return new DoctorPerformanceResponse(
                range.fromDate(),
                range.toDate(),
                "Ranked by completed appointments, then active appointment volume, then collected revenue.",
                "APPROVED patient feedback only (1-5 stars).",
                readTopDoctors(range.fromDate(), range.toDate())
        );
    }

    private DateRange resolveRange(LocalDate from, LocalDate to) {
        LocalDate today = LocalDate.now(COLOMBO_ZONE);
        LocalDate toDate = (to != null) ? to : today;
        LocalDate fromDate = (from != null) ? from : toDate.minusDays(29);

        if (fromDate.isAfter(toDate)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "'from' date cannot be after 'to' date");
        }
        return new DateRange(fromDate, toDate);
    }

    private OverallSnapshot readOverall(LocalDate fromDate, LocalDate toDate) {
        AppointmentRepository.OverallMetricsProjection overall =
                appointmentRepository.getOverallAnalytics(fromDate, toDate);

        long total = overall != null ? overall.getTotalAppointments() : 0L;
        long completed = overall != null ? overall.getCompletedAppointments() : 0L;
        long noShow = overall != null ? overall.getNoShowAppointments() : 0L;
        long cancelled = overall != null ? overall.getCancelledAppointments() : 0L;
        BigDecimal totalRevenue = overall != null ? nonNullAmount(overall.getTotalRevenue()) : BigDecimal.ZERO;
        BigDecimal pendingRevenue = overall != null ? nonNullAmount(overall.getPendingRevenue()) : BigDecimal.ZERO;

        long nonCancelled = total - cancelled;
        double noShowRate = nonCancelled <= 0
                ? 0.0
                : BigDecimal.valueOf((noShow * 100.0) / nonCancelled)
                        .setScale(1, RoundingMode.HALF_UP)
                        .doubleValue();

        return new OverallSnapshot(total, completed, noShow, cancelled, noShowRate, totalRevenue, pendingRevenue);
    }

    private List<AnalyticsSummaryResponse.TypeBreakdown> readTypeBreakdown(LocalDate fromDate, LocalDate toDate) {
        return appointmentRepository.getConsultationTypeBreakdown(fromDate, toDate).stream()
                .map(row -> new AnalyticsSummaryResponse.TypeBreakdown(
                        row.getType(),
                        row.getCount(),
                        nonNullAmount(row.getRevenue())
                ))
                .toList();
    }

    private List<AnalyticsSummaryResponse.DailyTrend> readDailyTrend(LocalDate fromDate, LocalDate toDate) {
        return appointmentRepository.getDailyTrend(fromDate, toDate).stream()
                .map(row -> new AnalyticsSummaryResponse.DailyTrend(
                        row.getDate(),
                        row.getAppointments(),
                        nonNullAmount(row.getRevenue())
                ))
                .toList();
    }

    private List<AnalyticsSummaryResponse.TopDoctorMetric> readTopDoctors(LocalDate fromDate, LocalDate toDate) {
        List<AppointmentRepository.TopDoctorProjection> rawTopDoctors =
                appointmentRepository.getTopDoctorAnalytics(fromDate, toDate, PageRequest.of(0, TOP_DOCTOR_LIMIT));
        if (rawTopDoctors.isEmpty()) {
            return List.of();
        }

        List<UUID> doctorIds = rawTopDoctors.stream()
                .map(AppointmentRepository.TopDoctorProjection::getDoctorId)
                .toList();

        Map<UUID, Doctor> doctorMap = doctorRepository.findWithDetailsByIdIn(doctorIds).stream()
                .collect(Collectors.toMap(Doctor::getId, Function.identity()));

        Map<UUID, FeedbackRepository.DoctorRatingProjection> ratingMap = feedbackRepository
                .getApprovedDoctorRatings()
                .stream()
                .collect(Collectors.toMap(FeedbackRepository.DoctorRatingProjection::getDoctorId, Function.identity()));

        return rawTopDoctors.stream()
                .map(row -> {
                    Doctor doc = doctorMap.get(row.getDoctorId());
                    String name = (doc != null) ? doc.getUser().getFullName() : "Unknown Doctor";
                    String spec = (doc != null) ? doc.getSpecialisation().getName() : "—";
                    FeedbackRepository.DoctorRatingProjection ratingRow = ratingMap.get(row.getDoctorId());
                    long ratingCount = ratingRow != null ? ratingRow.getRatingCount() : 0L;
                    Double averageRating = (ratingRow != null && ratingCount > 0 && ratingRow.getAverageRating() != null)
                            ? BigDecimal.valueOf(ratingRow.getAverageRating()).setScale(2, RoundingMode.HALF_UP).doubleValue()
                            : null;
                    return new AnalyticsSummaryResponse.TopDoctorMetric(
                            row.getDoctorId(),
                            name,
                            spec,
                            row.getTotalAppointments(),
                            row.getCompletedAppointments(),
                            nonNullAmount(row.getRevenue()),
                            averageRating,
                            ratingCount
                    );
                })
                .toList();
    }

    private List<AnalyticsSummaryResponse.TodaySessionSummary> readTodaySessions(LocalDate today) {
        List<ChannelSession> sessions = sessionRepository.findBySessionDateOrderByStartTimeAsc(today);
        if (sessions.isEmpty()) {
            return List.of();
        }

        List<UUID> sessionIds = sessions.stream().map(ChannelSession::getId).toList();
        Map<UUID, AppointmentRepository.SessionBookingStatProjection> statsBySession = appointmentRepository
                .findSessionBookingStats(sessionIds)
                .stream()
                .collect(Collectors.toMap(AppointmentRepository.SessionBookingStatProjection::getSessionId, Function.identity()));

        return sessions.stream()
                .map(session -> {
                    AppointmentRepository.SessionBookingStatProjection stat = statsBySession.get(session.getId());
                    long totalBookings = stat != null ? stat.getActiveBookings() : 0L;
                    int maxNumber = stat != null ? stat.getMaxNumber() : 0;
                    boolean closed = session.getStatus() == SessionStatus.CANCELLED
                            || session.getStatus() == SessionStatus.COMPLETED;
                    int numbersLeft = closed ? 0 : Math.max(0, session.getMaxPatients() - maxNumber);
                    Integer nowServing = (session.getNowServing() != null && session.getNowServing() > 0)
                            ? session.getNowServing()
                            : null;
                    return new AnalyticsSummaryResponse.TodaySessionSummary(
                            session.getId(),
                            session.getDoctor().getUser().getFullName(),
                            session.getDoctor().getSpecialisation().getName(),
                            session.getSessionType(),
                            session.getStartTime(),
                            session.getEndTime(),
                            session.getRoom() != null ? session.getRoom().getName() : "Online",
                            session.getStatus(),
                            totalBookings,
                            session.getMaxPatients(),
                            nowServing,
                            numbersLeft,
                            session.getDelayMinutes()
                    );
                })
                .toList();
    }

    private static BigDecimal nonNullAmount(BigDecimal value) {
        return value != null ? value : BigDecimal.ZERO;
    }

    private record DateRange(LocalDate fromDate, LocalDate toDate) {}

    private record OverallSnapshot(
            long total,
            long completed,
            long noShow,
            long cancelled,
            double noShowRate,
            BigDecimal totalRevenue,
            BigDecimal pendingRevenue
    ) {}
}
