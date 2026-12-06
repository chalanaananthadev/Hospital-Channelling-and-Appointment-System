
package com.medichannel.service;

import com.medichannel.dto.feedback.FeedbackRequest;
import com.medichannel.dto.feedback.FeedbackResponse;
import com.medichannel.entity.Appointment;
import com.medichannel.entity.Feedback;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.FeedbackStatus;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.AppointmentRepository;
import com.medichannel.repository.FeedbackRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;
    private final AppointmentRepository appointmentRepository;

    public FeedbackService(
            FeedbackRepository feedbackRepository,
            AppointmentRepository appointmentRepository
    ) {
        this.feedbackRepository = feedbackRepository;
        this.appointmentRepository = appointmentRepository;
    }

    @Transactional
    public FeedbackResponse submitFeedback(
            UUID appointmentId,
            FeedbackRequest request,
            UserAccount actor
    ) {

        // 1. Find appointment.
        Appointment appointment = appointmentRepository
                .findWithDetailsById(appointmentId)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "Appointment not found"
                ));

        // 2. Verify appointment belongs to logged-in patient.
        if (!appointment.getPatient().getUser().getId()
                .equals(actor.getId())) {
            throw new ApiException(
                    HttpStatus.NOT_FOUND,
                    "Appointment not found"
            );
        }

        // 3. Only completed appointments can receive feedback.
        if (appointment.getStatus() != AppointmentStatus.COMPLETED) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "Feedback can only be submitted for completed appointments"
            );
        }

        // 4. Validate rating.
        if (request.rating() < 1 || request.rating() > 5) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Rating must be between 1 and 5"
            );
        }

        // 5. Prevent duplicate feedback.
        if (feedbackRepository.existsByAppointmentId(appointmentId)) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "Feedback has already been submitted for this appointment"
            );
        }

        // 6. Create feedback.
        Feedback feedback = new Feedback();

        feedback.setAppointment(appointment);
        feedback.setPatient(appointment.getPatient());
        feedback.setDoctor(appointment.getSession().getDoctor());
        feedback.setRating(request.rating());
        feedback.setComment(
                request.comment() == null
                        ? null
                        : request.comment().trim()
        );
        feedback.setStatus(FeedbackStatus.PENDING);

        Feedback saved = feedbackRepository.save(feedback);

        return toResponse(saved);
    }

    private FeedbackResponse toResponse(Feedback feedback) {
        return new FeedbackResponse(
                feedback.getId(),
                feedback.getAppointment().getId(),
                feedback.getDoctor().getId(),
                feedback.getDoctor().getUser().getFullName(),
                feedback.getRating(),
                feedback.getComment(),
                feedback.getStatus(),
                feedback.getCreatedAt()
        );
    }
}
