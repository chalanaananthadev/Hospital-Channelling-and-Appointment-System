package com.medichannel.repository;

import com.medichannel.entity.Feedback;
import com.medichannel.enums.FeedbackStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface FeedbackRepository extends JpaRepository<Feedback, UUID> {

    Optional<Feedback> findByAppointmentId(UUID appointmentId);

    boolean existsByAppointmentId(UUID appointmentId);

    @EntityGraph(attributePaths = {
            "appointment",
            "patient",
            "patient.user",
            "doctor",
            "doctor.user"
    })
    @Query("""
            SELECT f FROM Feedback f
            WHERE (:hasStatus = false OR f.status = :status)
            ORDER BY f.createdAt DESC
            """)
    Page<Feedback> findForModeration(
            @Param("hasStatus") boolean hasStatus,
            @Param("status") FeedbackStatus status,
            Pageable pageable
    );

    interface DoctorRatingProjection {
        UUID getDoctorId();
        Double getAverageRating();
        long getRatingCount();
    }

    /**
     * Only moderator-approved patient feedback contributes to doctor performance ratings.
     */
    @Query("""
            SELECT f.doctor.id AS doctorId,
                   AVG(f.rating) AS averageRating,
                   COUNT(f) AS ratingCount
            FROM Feedback f
            WHERE f.status = com.medichannel.enums.FeedbackStatus.APPROVED
            GROUP BY f.doctor.id
            """)
    List<DoctorRatingProjection> getApprovedDoctorRatings();
}
