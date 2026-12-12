package com.medichannel.controller;

import com.medichannel.dto.admin.AdminFeedbackResponse;
import com.medichannel.dto.admin.AdminNoticeResponse;
import com.medichannel.dto.admin.FeedbackModerationRequest;
import com.medichannel.dto.admin.NoticePublishRequest;
import com.medichannel.dto.admin.NoticeUpsertRequest;
import com.medichannel.dto.common.PageResponse;
import com.medichannel.enums.FeedbackStatus;
import com.medichannel.security.AuthenticatedUser;
import com.medichannel.service.AdminModerationService;
import jakarta.validation.Valid;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminModerationController {

    private final AdminModerationService moderationService;

    public AdminModerationController(AdminModerationService moderationService) {
        this.moderationService = moderationService;
    }

    // ==================== FEEDBACK ====================

    @GetMapping("/feedback")
    public ResponseEntity<PageResponse<AdminFeedbackResponse>> listFeedback(
            @RequestParam(required = false) FeedbackStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "15") int size
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(moderationService.listFeedback(status, page, size));
    }

    @PatchMapping("/feedback/{id}/status")
    public ResponseEntity<AdminFeedbackResponse> moderateFeedback(
            @PathVariable UUID id,
            @Valid @RequestBody FeedbackModerationRequest request
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(moderationService.moderateFeedback(id, request.status()));
    }

    // ==================== NOTICES ====================

    @GetMapping("/notices")
    public ResponseEntity<PageResponse<AdminNoticeResponse>> listNotices(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(moderationService.listNotices(page, size));
    }

    @PostMapping("/notices")
    public ResponseEntity<AdminNoticeResponse> createNotice(
            @Valid @RequestBody NoticeUpsertRequest request,
            @AuthenticationPrincipal AuthenticatedUser currentUser
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .cacheControl(CacheControl.noStore())
                .body(moderationService.createNotice(request, currentUser.getUser()));
    }

    @PutMapping("/notices/{id}")
    public ResponseEntity<AdminNoticeResponse> updateNotice(
            @PathVariable UUID id,
            @Valid @RequestBody NoticeUpsertRequest request
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(moderationService.updateNotice(id, request));
    }

    @PatchMapping("/notices/{id}/publish")
    public ResponseEntity<AdminNoticeResponse> setPublished(
            @PathVariable UUID id,
            @Valid @RequestBody NoticePublishRequest request
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(moderationService.setNoticePublished(id, request.published()));
    }

    @DeleteMapping("/notices/{id}")
    public ResponseEntity<Void> deleteNotice(@PathVariable UUID id) {
        moderationService.deleteNotice(id);
        return ResponseEntity.noContent()
                .cacheControl(CacheControl.noStore())
                .build();
    }
}
