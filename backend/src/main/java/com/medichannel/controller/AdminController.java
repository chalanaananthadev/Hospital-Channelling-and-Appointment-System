package com.medichannel.controller;

import com.medichannel.dto.admin.AdminDashboardResponse;
import com.medichannel.dto.admin.AuditLogResponse;
import com.medichannel.dto.admin.CreateStaffAccountRequest;
import com.medichannel.dto.admin.StaffAccountResponse;
import com.medichannel.dto.admin.StaffPasswordResetRequest;
import com.medichannel.dto.admin.StaffStatusRequest;
import com.medichannel.dto.common.PageResponse;
import com.medichannel.enums.AuditAction;
import com.medichannel.enums.Role;
import com.medichannel.security.AuthenticatedUser;
import com.medichannel.service.AdminService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<AdminDashboardResponse> dashboard() {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(adminService.dashboard());
    }

    @GetMapping("/staff")
    public ResponseEntity<PageResponse<StaffAccountResponse>> listStaff(
            @RequestParam(required = false) Role role,
            @RequestParam(required = false) Boolean active,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "15") int size
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(adminService.listStaff(role, active, page, size));
    }

    @PostMapping("/staff")
    public ResponseEntity<StaffAccountResponse> createStaff(
            @Valid @RequestBody CreateStaffAccountRequest request,
            @AuthenticationPrincipal AuthenticatedUser principal,
            HttpServletRequest http
    ) {
        StaffAccountResponse body = adminService.createStaff(
                principal.getUser(),
                request,
                http.getRemoteAddr()
        );
        return ResponseEntity.status(HttpStatus.CREATED)
                .cacheControl(CacheControl.noStore())
                .body(body);
    }

    @PatchMapping("/staff/{id}/status")
    public ResponseEntity<StaffAccountResponse> updateStatus(
            @PathVariable UUID id,
            @Valid @RequestBody StaffStatusRequest request,
            @AuthenticationPrincipal AuthenticatedUser principal,
            HttpServletRequest http
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(adminService.updateStaffStatus(principal.getUser(), id, request, http.getRemoteAddr()));
    }

    @PostMapping("/staff/{id}/reset-password")
    public ResponseEntity<StaffAccountResponse> resetPassword(
            @PathVariable UUID id,
            @Valid @RequestBody StaffPasswordResetRequest request,
            @AuthenticationPrincipal AuthenticatedUser principal,
            HttpServletRequest http
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(adminService.resetStaffPassword(principal.getUser(), id, request, http.getRemoteAddr()));
    }

    @GetMapping("/audit-logs")
    public ResponseEntity<PageResponse<AuditLogResponse>> auditLogs(
            @RequestParam(required = false) AuditAction action,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(adminService.listAuditLogs(action, page, size));
    }
}