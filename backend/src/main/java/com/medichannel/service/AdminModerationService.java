package com.medichannel.service;

import com.medichannel.dto.admin.AdminFeedbackResponse;
import com.medichannel.dto.admin.AdminNoticeResponse;
import com.medichannel.dto.admin.NoticeUpsertRequest;
import com.medichannel.dto.common.PageResponse;
import com.medichannel.entity.Feedback;
import com.medichannel.entity.Notice;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.FeedbackStatus;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.FeedbackRepository;
import com.medichannel.repository.NoticeRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.UUID;

@Service
public class AdminModerationService {

    private final FeedbackRepository feedbackRepository;
    private final NoticeRepository noticeRepository;

    public AdminModerationService(
            FeedbackRepository feedbackRepository,
            NoticeRepository noticeRepository
    ) {
        this.feedbackRepository = feedbackRepository;
        this.noticeRepository = noticeRepository;
    }

    // ==================== FEEDBACK MODERATION ====================

    @Transactional(readOnly = true)
    public PageResponse<AdminFeedbackResponse> listFeedback(
            FeedbackStatus status,
            int page,
            int size
    ) {
        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);
        boolean hasStatus = status != null;
        FeedbackStatus safeStatus = hasStatus ? status : FeedbackStatus.PENDING;

        Page<AdminFeedbackResponse> result = feedbackRepository
                .findForModeration(hasStatus, safeStatus, PageRequest.of(safePage, safeSize))
                .map(this::toFeedbackResponse);

        return PageResponse.from(result);
    }

    @Transactional
    public AdminFeedbackResponse moderateFeedback(UUID feedbackId, FeedbackStatus newStatus) {
        if (newStatus != FeedbackStatus.APPROVED
                && newStatus != FeedbackStatus.HIDDEN
                && newStatus != FeedbackStatus.DELETED) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Moderation status must be APPROVED, HIDDEN, or DELETED"
            );
        }

        Feedback feedback = feedbackRepository.findById(feedbackId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Feedback not found"));

        feedback.setStatus(newStatus);
        Feedback saved = feedbackRepository.save(feedback);
        return toFeedbackResponse(saved);
    }

    // ==================== HOSPITAL NOTICES ====================

    @Transactional(readOnly = true)
    public PageResponse<AdminNoticeResponse> listNotices(int page, int size) {
        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);
        Page<AdminNoticeResponse> result = noticeRepository
                .findAllByOrderByCreatedAtDesc(PageRequest.of(safePage, safeSize))
                .map(this::toNoticeResponse);
        return PageResponse.from(result);
    }

    @Transactional
    public AdminNoticeResponse createNotice(NoticeUpsertRequest request, UserAccount actor) {
        Notice notice = new Notice();
        notice.setTitle(request.title().trim());
        notice.setBody(request.body().trim());
        notice.setPublished(request.published());
        notice.setPublishedAt(request.published() ? Instant.now() : null);
        notice.setCreatedBy(actor);
        return toNoticeResponse(noticeRepository.save(notice));
    }

    @Transactional
    public AdminNoticeResponse updateNotice(UUID id, NoticeUpsertRequest request) {
        Notice notice = noticeRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Notice not found"));

        notice.setTitle(request.title().trim());
        notice.setBody(request.body().trim());
        if (request.published() && !notice.isPublished()) {
            notice.setPublishedAt(Instant.now());
        } else if (!request.published()) {
            notice.setPublishedAt(null);
        }
        notice.setPublished(request.published());

        return toNoticeResponse(noticeRepository.save(notice));
    }

    @Transactional
    public AdminNoticeResponse setNoticePublished(UUID id, boolean published) {
        Notice notice = noticeRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Notice not found"));

        notice.setPublished(published);
        notice.setPublishedAt(published ? Instant.now() : null);
        return toNoticeResponse(noticeRepository.save(notice));
    }

    @Transactional
    public void deleteNotice(UUID id) {
        if (!noticeRepository.existsById(id)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Notice not found");
        }
        noticeRepository.deleteById(id);
    }

    // ==================== MAPPERS ====================

    private AdminFeedbackResponse toFeedbackResponse(Feedback f) {
        return new AdminFeedbackResponse(
                f.getId(),
                f.getAppointment().getId(),
                f.getAppointment().getBookingReference(),
                f.getPatient().getUser().getFullName(),
                f.getDoctor().getUser().getFullName(),
                f.getRating(),
                f.getComment(),
                f.getStatus(),
                f.getCreatedAt()
        );
    }

    private AdminNoticeResponse toNoticeResponse(Notice n) {
        return new AdminNoticeResponse(
                n.getId(),
                n.getTitle(),
                n.getBody(),
                n.isPublished(),
                n.getPublishedAt(),
                n.getCreatedBy() == null ? "System" : n.getCreatedBy().getFullName(),
                n.getCreatedAt(),
                n.getUpdatedAt()
        );
    }
}
