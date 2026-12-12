package com.medichannel.controller;

import com.medichannel.dto.admin.AdminUserResponse;
import com.medichannel.dto.admin.CreateStaffRequest;
import com.medichannel.dto.admin.PasswordResetResponse;
import com.medichannel.dto.admin.StaffCreatedResponse;
import com.medichannel.dto.admin.UserStatusUpdateRequest;
import com.medichannel.dto.common.PageResponse;
import com.medichannel.enums.Role;
import com.medichannel.security.AuthenticatedUser;
import com.medichannel.service.AdminUserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/admin/users")
@PreAuthorize("hasRole('ADMIN')")
public class AdminUserController {

    private final AdminUserService adminUserService;

    public AdminUserController(AdminUserService adminUserService) {
        this.adminUserService = adminUserService;
    }

    @GetMapping
    public ResponseEntity<PageResponse<AdminUserResponse>> listUsers(
            @RequestParam(required = false) Role role,
            @RequestParam(required = false) Boolean active,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(adminUserService.listUsers(role, active, search, page, size));
    }

    @PostMapping
    public ResponseEntity<StaffCreatedResponse> createStaff(
            @Valid @RequestBody CreateStaffRequest request,
            @AuthenticationPrincipal AuthenticatedUser currentUser,
            HttpServletRequest httpRequest
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .cacheControl(CacheControl.noStore())
                .body(adminUserService.createStaffAccount(
                        request,
                        currentUser.getUser(),
                        extractClientIp(httpRequest)
                ));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<AdminUserResponse> updateStatus(
            @PathVariable UUID id,
            @Valid @RequestBody UserStatusUpdateRequest request,
            @AuthenticationPrincipal AuthenticatedUser currentUser,
            HttpServletRequest httpRequest
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(adminUserService.updateUserStatus(
                        id,
                        request.active(),
                        currentUser.getUser(),
                        extractClientIp(httpRequest)
                ));
    }

    @PostMapping("/{id}/reset-password")
    public ResponseEntity<PasswordResetResponse> resetPassword(
            @PathVariable UUID id,
            @AuthenticationPrincipal AuthenticatedUser currentUser,
            HttpServletRequest httpRequest
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(adminUserService.resetStaffPassword(
                        id,
                        currentUser.getUser(),
                        extractClientIp(httpRequest)
                ));
    }

    private String extractClientIp(HttpServletRequest request) {
        String forwarded = request.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) {
            return forwarded.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }
}
