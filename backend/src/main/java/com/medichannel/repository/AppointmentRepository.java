package com.medichannel.repository;

import com.medichannel.entity.Appointment;
import com.medichannel.enums.AppointmentStatus;
import jakarta.persistence.LockModeType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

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
        List<Appointment> findMyAppointments(@Param("userId") UUID userId);

        @Lock(LockModeType.PESSIMISTIC_WRITE)
        @Query("SELECT a FROM Appointment a WHERE a.id = :id")
        Optional<Appointment> findByIdForUpdate(@Param("id") UUID id);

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
}
