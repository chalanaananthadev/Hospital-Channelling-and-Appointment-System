
package com.medichannel.controller;

import com.medichannel.dto.feedback.FeedbackRequest;
import com.medichannel.dto.feedback.FeedbackResponse;
import com.medichannel.entity.UserAccount;
import com.medichannel.security.AuthenticatedUser;
import com.medichannel.service.FeedbackService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {

    private final FeedbackService feedbackService;

    public FeedbackController(FeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    @PostMapping("/appointments/{appointmentId}")
    @ResponseStatus(HttpStatus.CREATED)
    public FeedbackResponse submitFeedback(
            @PathVariable UUID appointmentId,
            @Valid @RequestBody FeedbackRequest request,
            @AuthenticationPrincipal AuthenticatedUser authenticatedUser
    ) {
        UserAccount actor = authenticatedUser.getUser();

        return feedbackService.submitFeedback(
                appointmentId,
                request,
                actor
        );
    }
}
