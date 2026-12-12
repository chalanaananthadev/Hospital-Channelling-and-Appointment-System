package com.medichannel.service;

import com.medichannel.dto.analytics.AnalyticsSummaryResponse;
import com.medichannel.dto.analytics.AppointmentAnalyticsResponse;
import com.medichannel.dto.analytics.DoctorPerformanceResponse;
import com.medichannel.dto.analytics.RevenueAnalyticsResponse;
import com.medichannel.entity.ChannelSession;
import com.medichannel.entity.Doctor;
import com.medichannel.entity.Room;
import com.medichannel.entity.Specialisation;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.AppointmentRepository;
import com.medichannel.repository.ChannelSessionRepository;
import com.medichannel.repository.DoctorRepository;
import com.medichannel.repository.FeedbackRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.ZoneId;
import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AnalyticsServiceTest {

    @Mock
    private AppointmentRepository appointmentRepository;

    @Mock
    private DoctorRepository doctorRepository;

    @Mock
    private ChannelSessionRepository sessionRepository;

    @Mock
    private FeedbackRepository feedbackRepository;

    private AnalyticsService analyticsService;

    @BeforeEach
    void setUp() {
        analyticsService = new AnalyticsService(
                appointmentRepository,
                doctorRepository,
                sessionRepository,
                feedbackRepository
        );
    }

    @Test
    void getSummary_computesKnownMetricsRatingsAndTodaySessions() {
        LocalDate from = LocalDate.of(2026, 12, 1);
        LocalDate to = LocalDate.of(2026, 12, 12);
        LocalDate today = LocalDate.now(ZoneId.of("Asia/Colombo"));

        AppointmentRepository.OverallMetricsProjection overall = mock(AppointmentRepository.OverallMetricsProjection.class);
        when(overall.getTotalAppointments()).thenReturn(10L);
        when(overall.getCompletedAppointments()).thenReturn(5L);
        when(overall.getNoShowAppointments()).thenReturn(1L);
        when(overall.getCancelledAppointments()).thenReturn(2L);
        when(overall.getTotalRevenue()).thenReturn(new BigDecimal("18000.00"));
        when(overall.getPendingRevenue()).thenReturn(new BigDecimal("6000.00"));
        when(appointmentRepository.getOverallAnalytics(from, to)).thenReturn(overall);

        AppointmentRepository.TypeBreakdownProjection physical = mock(AppointmentRepository.TypeBreakdownProjection.class);
        when(physical.getType()).thenReturn(SessionType.PHYSICAL);
        when(physical.getCount()).thenReturn(6L);
        when(physical.getRevenue()).thenReturn(new BigDecimal("12000.00"));

        AppointmentRepository.TypeBreakdownProjection online = mock(AppointmentRepository.TypeBreakdownProjection.class);
        when(online.getType()).thenReturn(SessionType.ONLINE);
        when(online.getCount()).thenReturn(4L);
        when(online.getRevenue()).thenReturn(new BigDecimal("6000.00"));
        when(appointmentRepository.getConsultationTypeBreakdown(from, to)).thenReturn(List.of(physical, online));

        UUID ratedDocId = UUID.randomUUID();
        UUID unratedDocId = UUID.randomUUID();
        AppointmentRepository.TopDoctorProjection doc1Proj = mock(AppointmentRepository.TopDoctorProjection.class);
        when(doc1Proj.getDoctorId()).thenReturn(ratedDocId);
        when(doc1Proj.getTotalAppointments()).thenReturn(5L);
        when(doc1Proj.getCompletedAppointments()).thenReturn(4L);
        when(doc1Proj.getRevenue()).thenReturn(new BigDecimal("14000.00"));

        AppointmentRepository.TopDoctorProjection doc2Proj = mock(AppointmentRepository.TopDoctorProjection.class);
        when(doc2Proj.getDoctorId()).thenReturn(unratedDocId);
        when(doc2Proj.getTotalAppointments()).thenReturn(3L);
        when(doc2Proj.getCompletedAppointments()).thenReturn(1L);
        when(doc2Proj.getRevenue()).thenReturn(new BigDecimal("4000.00"));

        when(appointmentRepository.getTopDoctorAnalytics(eq(from), eq(to), eq(PageRequest.of(0, 10))))
                .thenReturn(List.of(doc1Proj, doc2Proj));

        Doctor doc1 = doctorEntity(ratedDocId, "Dr. Nimali Perera", "Cardiology");
        Doctor doc2 = doctorEntity(unratedDocId, "Dr. Kamal Silva", "Dermatology");
        when(doctorRepository.findWithDetailsByIdIn(List.of(ratedDocId, unratedDocId)))
                .thenReturn(List.of(doc1, doc2));

        FeedbackRepository.DoctorRatingProjection rating1 = mock(FeedbackRepository.DoctorRatingProjection.class);
        when(rating1.getDoctorId()).thenReturn(ratedDocId);
        when(rating1.getAverageRating()).thenReturn(4.6666);
        when(rating1.getRatingCount()).thenReturn(3L);
        when(feedbackRepository.getApprovedDoctorRatings()).thenReturn(List.of(rating1));

        AppointmentRepository.DailyTrendProjection day1 = mock(AppointmentRepository.DailyTrendProjection.class);
        when(day1.getDate()).thenReturn(LocalDate.of(2026, 12, 10));
        when(day1.getAppointments()).thenReturn(8L);
        when(day1.getRevenue()).thenReturn(new BigDecimal("18000.00"));
        when(appointmentRepository.getDailyTrend(from, to)).thenReturn(List.of(day1));

        UUID sessionId = UUID.randomUUID();
        ChannelSession session = new ChannelSession();
        session.setId(sessionId);
        session.setDoctor(doc1);
        session.setSessionDate(today);
        session.setStartTime(LocalTime.of(9, 0));
        session.setEndTime(LocalTime.of(11, 0));
        session.setSessionType(SessionType.PHYSICAL);
        Room room = new Room();
        room.setName("Room 101");
        session.setRoom(room);
        session.setStatus(SessionStatus.IN_PROGRESS);
        session.setMaxPatients(20);
        session.setNowServing(3);
        session.setDelayMinutes(10);

        when(sessionRepository.countBySessionDateAndStatusNot(today, SessionStatus.CANCELLED)).thenReturn(2L);
        when(sessionRepository.countBySessionDateAndStatusIn(eq(today), any())).thenReturn(1L);
        when(sessionRepository.findBySessionDateOrderByStartTimeAsc(today)).thenReturn(List.of(session));

        AppointmentRepository.SessionBookingStatProjection stat = mock(AppointmentRepository.SessionBookingStatProjection.class);
        when(stat.getSessionId()).thenReturn(sessionId);
        when(stat.getActiveBookings()).thenReturn(5L);
        when(stat.getMaxNumber()).thenReturn(6);
        when(appointmentRepository.findSessionBookingStats(List.of(sessionId))).thenReturn(List.of(stat));

        AnalyticsSummaryResponse summary = analyticsService.getSummary(from, to);

        assertEquals(10L, summary.totalAppointments());
        assertEquals(5L, summary.completedAppointments());
        assertEquals(1L, summary.noShowAppointments());
        assertEquals(2L, summary.cancelledAppointments());
        // Denominator is non-cancelled appointments: 1 / (10 - 2) * 100 = 12.5%
        assertEquals(12.5, summary.noShowRatePercent());
        assertEquals(new BigDecimal("18000.00"), summary.totalRevenue());
        assertEquals(new BigDecimal("6000.00"), summary.pendingRevenue());
        assertEquals(2L, summary.todaySessionsCount());
        assertEquals(1L, summary.activeSessionsCount());

        assertEquals(2, summary.topDoctors().size());
        assertEquals("Dr. Nimali Perera", summary.topDoctors().get(0).doctorName());
        assertEquals(4.67, summary.topDoctors().get(0).averageRating());
        assertEquals(3L, summary.topDoctors().get(0).ratingCount());
        assertEquals("Dr. Kamal Silva", summary.topDoctors().get(1).doctorName());
        assertNull(summary.topDoctors().get(1).averageRating());
        assertEquals(0L, summary.topDoctors().get(1).ratingCount());

        assertEquals(1, summary.todaySessions().size());
        assertEquals(5L, summary.todaySessions().get(0).totalBookings());
        assertEquals(14, summary.todaySessions().get(0).numbersLeft());
        assertEquals(3, summary.todaySessions().get(0).nowServing());
    }

    @Test
    void getSummary_handlesEmptyDatabaseGracefullyWithoutDivisionByZero() {
        LocalDate from = LocalDate.of(2026, 12, 1);
        LocalDate to = LocalDate.of(2026, 12, 5);
        LocalDate today = LocalDate.now(ZoneId.of("Asia/Colombo"));

        AppointmentRepository.OverallMetricsProjection overall = mock(AppointmentRepository.OverallMetricsProjection.class);
        when(overall.getTotalAppointments()).thenReturn(0L);
        when(overall.getCompletedAppointments()).thenReturn(0L);
        when(overall.getNoShowAppointments()).thenReturn(0L);
        when(overall.getCancelledAppointments()).thenReturn(0L);
        when(overall.getTotalRevenue()).thenReturn(null);
        when(overall.getPendingRevenue()).thenReturn(null);
        when(appointmentRepository.getOverallAnalytics(from, to)).thenReturn(overall);
        when(appointmentRepository.getConsultationTypeBreakdown(from, to)).thenReturn(List.of());
        when(appointmentRepository.getTopDoctorAnalytics(eq(from), eq(to), eq(PageRequest.of(0, 10))))
                .thenReturn(List.of());
        when(appointmentRepository.getDailyTrend(from, to)).thenReturn(List.of());
        when(sessionRepository.countBySessionDateAndStatusNot(today, SessionStatus.CANCELLED)).thenReturn(0L);
        when(sessionRepository.countBySessionDateAndStatusIn(eq(today), any())).thenReturn(0L);
        when(sessionRepository.findBySessionDateOrderByStartTimeAsc(today)).thenReturn(List.of());

        AnalyticsSummaryResponse summary = analyticsService.getSummary(from, to);

        assertEquals(0L, summary.totalAppointments());
        assertEquals(0.0, summary.noShowRatePercent());
        assertEquals(BigDecimal.ZERO, summary.totalRevenue());
        assertEquals(BigDecimal.ZERO, summary.pendingRevenue());
        assertTrue(summary.topDoctors().isEmpty());
        assertTrue(summary.dailyTrend().isEmpty());
        assertTrue(summary.todaySessions().isEmpty());
    }

    @Test
    void dateRangeValidation_rejectsInvertedDates() {
        LocalDate from = LocalDate.of(2026, 12, 15);
        LocalDate to = LocalDate.of(2026, 12, 10);

        ApiException ex = assertThrows(ApiException.class, () -> analyticsService.getSummary(from, to));
        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatus());

        assertThrows(ApiException.class, () -> analyticsService.getAppointmentAnalytics(from, to));
        assertThrows(ApiException.class, () -> analyticsService.getRevenueAnalytics(from, to));
        assertThrows(ApiException.class, () -> analyticsService.getDoctorPerformance(from, to));
    }

    @Test
    void subEndpoints_returnAppointmentRevenueAndDoctorBreakdowns() {
        LocalDate from = LocalDate.of(2026, 12, 1);
        LocalDate to = LocalDate.of(2026, 12, 12);

        AppointmentRepository.OverallMetricsProjection overall = mock(AppointmentRepository.OverallMetricsProjection.class);
        when(overall.getTotalAppointments()).thenReturn(4L);
        when(overall.getCompletedAppointments()).thenReturn(3L);
        when(overall.getNoShowAppointments()).thenReturn(1L);
        when(overall.getCancelledAppointments()).thenReturn(0L);
        when(overall.getTotalRevenue()).thenReturn(new BigDecimal("9000.00"));
        when(overall.getPendingRevenue()).thenReturn(new BigDecimal("3000.00"));
        when(appointmentRepository.getOverallAnalytics(from, to)).thenReturn(overall);
        when(appointmentRepository.getConsultationTypeBreakdown(from, to)).thenReturn(List.of());
        when(appointmentRepository.getTopDoctorAnalytics(eq(from), eq(to), eq(PageRequest.of(0, 10))))
                .thenReturn(List.of());

        AppointmentRepository.DailyTrendProjection day = mock(AppointmentRepository.DailyTrendProjection.class);
        when(day.getDate()).thenReturn(LocalDate.of(2026, 12, 11));
        when(day.getAppointments()).thenReturn(4L);
        when(day.getRevenue()).thenReturn(new BigDecimal("9000.00"));
        when(day.getPendingRevenue()).thenReturn(new BigDecimal("3000.00"));
        when(appointmentRepository.getDailyTrend(from, to)).thenReturn(List.of(day));

        AppointmentAnalyticsResponse apptRes = analyticsService.getAppointmentAnalytics(from, to);
        assertEquals(25.0, apptRes.noShowRatePercent());
        assertEquals(1, apptRes.dailyTrend().size());

        RevenueAnalyticsResponse revRes = analyticsService.getRevenueAnalytics(from, to);
        assertEquals(new BigDecimal("9000.00"), revRes.collectedRevenue());
        assertEquals(new BigDecimal("3000.00"), revRes.pendingRevenue());
        assertEquals(new BigDecimal("3000.00"), revRes.dailyRevenue().get(0).pendingRevenue());

        DoctorPerformanceResponse docRes = analyticsService.getDoctorPerformance(from, to);
        assertTrue(docRes.doctors().isEmpty());
        assertTrue(docRes.ratingEligibility().contains("APPROVED"));
    }

    private static Doctor doctorEntity(UUID id, String fullName, String specName) {
        UserAccount user = new UserAccount();
        user.setId(UUID.randomUUID());
        user.setFullName(fullName);

        Specialisation spec = new Specialisation();
        spec.setId(UUID.randomUUID());
        spec.setName(specName);

        Doctor doctor = new Doctor();
        doctor.setId(id);
        doctor.setUser(user);
        doctor.setSpecialisation(spec);
        return doctor;
    }
}
