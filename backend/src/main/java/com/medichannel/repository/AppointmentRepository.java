package com.medichannel.repository;

import com.medichannel.entity.Appointment;
import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.SessionType;
import jakarta.persistence.LockModeType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface AppointmentRepository extends JpaRepository<Appointment, UUID> {
        // Member 4 integration: internal scalar projection, never a public patient list.
        interface QueuePositionRow {
                UUID getSessionId();
                UUID getAppointmentId();
                int getAppointmentNumber();
                AppointmentStatus getStatus();
        }

        @Query("""
                        select a.session.id as sessionId, a.id as appointmentId,
                               a.appointmentNumber as appointmentNumber, a.status as status
                        from Appointment a where a.session.id in :sessionIds
                        """)
        List<QueuePositionRow> findQueuePositions(@Param("sessionIds") Collection<UUID> sessionIds);

        // Member 4 integration: scalar lookup avoids loading stale lifecycle entities before locking.
        @Query("select a.session.id from Appointment a where a.id = :id")
        Optional<UUID> findSessionIdById(@Param("id") UUID id);


        @Query("select coalesce(max(a.appointmentNumber), 0) from Appointment a where a.session.id = :sessionId")
        int findMaxNumberBySessionId(@Param("sessionId") UUID sessionId);

        @Query("""
                        select count(a) from Appointment a
                        where a.session.id = :sessionId
                          and a.status <> com.medichannel.enums.AppointmentStatus.CANCELLED
                        """)
        long countActiveBySessionId(@Param("sessionId") UUID sessionId);

        List<Appointment> findBySessionIdOrderByAppointmentNumberAsc(UUID sessionId);

        @EntityGraph(attributePaths = { "patient", "patient.user" })
        @Query("SELECT a FROM Appointment a WHERE a.session.id = :sessionId ORDER BY a.appointmentNumber ASC")
        List<Appointment> findQueueBySessionId(@Param("sessionId") UUID sessionId);

        @EntityGraph(attributePaths = {
                        "patient",
                        "patient.user",
                        "session",
                        "session.doctor",
                        "session.doctor.user",
                        "session.doctor.specialisation",
                        "session.room"
        })
        Optional<Appointment> findWithDetailsById(UUID id);

        @EntityGraph(attributePaths = {
                        "patient",
                        "patient.user",
                        "session",
                        "session.doctor",
                        "session.doctor.user",
                        "session.doctor.specialisation",
                        "session.room"
        })
        @Query("""
                        SELECT a FROM Appointment a
                        WHERE a.patient.user.id = :userId
                        ORDER BY a.session.sessionDate DESC,
                                 a.session.startTime DESC
                        """)
        List<Appointment> findMyAppointments(
                        @Param("userId") UUID userId);

        @Lock(LockModeType.PESSIMISTIC_WRITE)
        @Query("SELECT a FROM Appointment a WHERE a.id = :id")
        Optional<Appointment> findByIdForUpdate(
                        @Param("id") UUID id);

        @EntityGraph(attributePaths = {
                        "patient",
                        "patient.user",
                        "session",
                        "session.doctor",
                        "session.doctor.user",
                        "session.room"
        })
        @Query("""
                        SELECT a FROM Appointment a
                        WHERE a.session.sessionDate = :date
                          AND (:hasSession = false OR a.session.id = :sessionId)
                          AND (
                              :hasQuery = false
                              OR LOWER(a.bookingReference) LIKE :bookingRefPattern
                              OR a.patient.nicHmac = :nicHash
                          )
                        ORDER BY a.session.startTime ASC, a.appointmentNumber ASC
                        """)
        Page<Appointment> searchForReception(
                        @Param("date") LocalDate date,
                        @Param("hasSession") boolean hasSession,
                        @Param("sessionId") UUID sessionId,
                        @Param("hasQuery") boolean hasQuery,
                        @Param("bookingRefPattern") String bookingRefPattern,
                        @Param("nicHash") String nicHash,
                        Pageable pageable
        );

        // ==================== ANALYTICS AGGREGATIONS ====================

        interface OverallMetricsProjection {
                long getTotalAppointments();
                long getCompletedAppointments();
                long getNoShowAppointments();
                long getCancelledAppointments();
                BigDecimal getTotalRevenue();
                BigDecimal getPendingRevenue();
        }

        interface TypeBreakdownProjection {
                SessionType getType();
                long getCount();
                BigDecimal getRevenue();
        }

        interface TopDoctorProjection {
                UUID getDoctorId();
                long getTotalAppointments();
                long getCompletedAppointments();
                BigDecimal getRevenue();
        }

        interface DailyTrendProjection {
                LocalDate getDate();
                long getAppointments();
                BigDecimal getRevenue();
                BigDecimal getPendingRevenue();
        }

        interface SessionBookingStatProjection {
                UUID getSessionId();
                long getActiveBookings();
                int getMaxNumber();
        }

        @Query("""
                        SELECT COUNT(a) AS totalAppointments,
                               COALESCE(SUM(CASE WHEN a.status = com.medichannel.enums.AppointmentStatus.COMPLETED THEN 1 ELSE 0 END), 0) AS completedAppointments,
                               COALESCE(SUM(CASE WHEN a.status = com.medichannel.enums.AppointmentStatus.NO_SHOW THEN 1 ELSE 0 END), 0) AS noShowAppointments,
                               COALESCE(SUM(CASE WHEN a.status = com.medichannel.enums.AppointmentStatus.CANCELLED THEN 1 ELSE 0 END), 0) AS cancelledAppointments,
                               COALESCE(SUM(CASE WHEN a.paymentStatus = com.medichannel.enums.PaymentStatus.PAID AND a.status <> com.medichannel.enums.AppointmentStatus.CANCELLED THEN a.session.fee ELSE 0 END), 0) AS totalRevenue,
                               COALESCE(SUM(CASE WHEN a.paymentStatus = com.medichannel.enums.PaymentStatus.PENDING AND a.status <> com.medichannel.enums.AppointmentStatus.CANCELLED THEN a.session.fee ELSE 0 END), 0) AS pendingRevenue
                        FROM Appointment a
                        WHERE a.session.sessionDate >= :fromDate
                          AND a.session.sessionDate <= :toDate
                        """)
        OverallMetricsProjection getOverallAnalytics(
                        @Param("fromDate") LocalDate fromDate,
                        @Param("toDate") LocalDate toDate
        );

        @Query("""
                        SELECT a.appointmentType AS type,
                               COUNT(a) AS count,
                               COALESCE(SUM(CASE WHEN a.paymentStatus = com.medichannel.enums.PaymentStatus.PAID AND a.status <> com.medichannel.enums.AppointmentStatus.CANCELLED THEN a.session.fee ELSE 0 END), 0) AS revenue
                        FROM Appointment a
                        WHERE a.session.sessionDate >= :fromDate
                          AND a.session.sessionDate <= :toDate
                        GROUP BY a.appointmentType
                        """)
        List<TypeBreakdownProjection> getConsultationTypeBreakdown(
                        @Param("fromDate") LocalDate fromDate,
                        @Param("toDate") LocalDate toDate
        );

        @Query("""
                        SELECT a.session.doctor.id AS doctorId,
                               COUNT(a) AS totalAppointments,
                               COALESCE(SUM(CASE WHEN a.status = com.medichannel.enums.AppointmentStatus.COMPLETED THEN 1 ELSE 0 END), 0) AS completedAppointments,
                               COALESCE(SUM(CASE WHEN a.paymentStatus = com.medichannel.enums.PaymentStatus.PAID AND a.status <> com.medichannel.enums.AppointmentStatus.CANCELLED THEN a.session.fee ELSE 0 END), 0) AS revenue
                        FROM Appointment a
                        WHERE a.session.sessionDate >= :fromDate
                          AND a.session.sessionDate <= :toDate
                          AND a.status <> com.medichannel.enums.AppointmentStatus.CANCELLED
                        GROUP BY a.session.doctor.id
                        ORDER BY COALESCE(SUM(CASE WHEN a.status = com.medichannel.enums.AppointmentStatus.COMPLETED THEN 1 ELSE 0 END), 0) DESC,
                                 COUNT(a) DESC,
                                 COALESCE(SUM(CASE WHEN a.paymentStatus = com.medichannel.enums.PaymentStatus.PAID AND a.status <> com.medichannel.enums.AppointmentStatus.CANCELLED THEN a.session.fee ELSE 0 END), 0) DESC
                        """)
        List<TopDoctorProjection> getTopDoctorAnalytics(
                        @Param("fromDate") LocalDate fromDate,
                        @Param("toDate") LocalDate toDate,
                        Pageable pageable
        );

        @Query("""
                        SELECT a.session.sessionDate AS date,
                               COUNT(a) AS appointments,
                               COALESCE(SUM(CASE WHEN a.paymentStatus = com.medichannel.enums.PaymentStatus.PAID AND a.status <> com.medichannel.enums.AppointmentStatus.CANCELLED THEN a.session.fee ELSE 0 END), 0) AS revenue,
                               COALESCE(SUM(CASE WHEN a.paymentStatus = com.medichannel.enums.PaymentStatus.PENDING AND a.status <> com.medichannel.enums.AppointmentStatus.CANCELLED THEN a.session.fee ELSE 0 END), 0) AS pendingRevenue
                        FROM Appointment a
                        WHERE a.session.sessionDate >= :fromDate
                          AND a.session.sessionDate <= :toDate
                          AND a.status <> com.medichannel.enums.AppointmentStatus.CANCELLED
                        GROUP BY a.session.sessionDate
                        ORDER BY a.session.sessionDate ASC
                        """)
        List<DailyTrendProjection> getDailyTrend(
                        @Param("fromDate") LocalDate fromDate,
                        @Param("toDate") LocalDate toDate
        );

        @Query("""
                        SELECT a.session.id AS sessionId,
                               COALESCE(SUM(CASE WHEN a.status <> com.medichannel.enums.AppointmentStatus.CANCELLED THEN 1 ELSE 0 END), 0) AS activeBookings,
                               COALESCE(MAX(a.appointmentNumber), 0) AS maxNumber
                        FROM Appointment a
                        WHERE a.session.id IN :sessionIds
                        GROUP BY a.session.id
                        """)
        List<SessionBookingStatProjection> findSessionBookingStats(
                        @Param("sessionIds") Collection<UUID> sessionIds
        );

}
