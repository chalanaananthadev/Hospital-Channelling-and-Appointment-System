package com.medichannel.controller;

import com.medichannel.dto.common.PageResponse;
import com.medichannel.dto.reception.ReceptionAppointmentResponse;
import com.medichannel.dto.reception.RecordPaymentRequest;
import com.medichannel.dto.reception.WalkInBookingRequest;
import com.medichannel.service.ReceptionService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.UUID;

@RestController
@RequestMapping("/api/manager/reception")
@PreAuthorize("hasRole('MANAGER')")
public class ReceptionController {

    private final ReceptionService receptionService;

    public ReceptionController(ReceptionService receptionService) {
        this.receptionService = receptionService;
    }

    @GetMapping("/appointments")
    public ResponseEntity<PageResponse<ReceptionAppointmentResponse>> searchAppointments(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(required = false) UUID sessionId,
            @RequestParam(required = false) String query,
            @PageableDefault(size = 20) Pageable pageable
    ) {
        return ResponseEntity.ok(receptionService.searchAppointments(date, sessionId, query, pageable));
    }

    @PatchMapping("/appointments/{id}/arrive")
    public ResponseEntity<ReceptionAppointmentResponse> markArrived(@PathVariable UUID id) {
        return ResponseEntity.ok(receptionService.markArrived(id));
    }

    @PatchMapping("/appointments/{id}/payment")
    public ResponseEntity<ReceptionAppointmentResponse> recordPayment(
            @PathVariable UUID id,
            @Valid @RequestBody RecordPaymentRequest request
    ) {
        return ResponseEntity.ok(receptionService.recordPayment(id, request));
    }

    @PostMapping("/walk-in")
    public ResponseEntity<ReceptionAppointmentResponse> bookWalkIn(
            @Valid @RequestBody WalkInBookingRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED).body(receptionService.bookWalkIn(request));
    }
}
