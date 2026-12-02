
package com.medichannel.controller;

import com.medichannel.dto.appointment.BookingRequest;
import com.medichannel.dto.appointment.BookingResponse;
import com.medichannel.dto.appointment.PatientAppointmentResponse;
import com.medichannel.security.AuthenticatedUser;
import com.medichannel.service.AppointmentService;

import jakarta.validation.Valid;

import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.UUID;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/patient/appointments")
public class AppointmentController {

        private final AppointmentService appointmentService;

        public AppointmentController(
                        AppointmentService appointmentService) {
                this.appointmentService = appointmentService;
        }

        // Book appointment
        @PostMapping("/book")
        public ResponseEntity<BookingResponse> bookAppointment(
                        @Valid @RequestBody BookingRequest request,
                        @AuthenticationPrincipal AuthenticatedUser currentUser) {

                BookingResponse response = appointmentService.bookAppointment(
                                currentUser.getId(),
                                request);

                return ResponseEntity.status(HttpStatus.CREATED)
                                .cacheControl(CacheControl.noStore())
                                .body(response);
        }

        // Get logged-in patient's appointments
        @GetMapping
        public ResponseEntity<List<PatientAppointmentResponse>> getMyAppointments(
                        @AuthenticationPrincipal AuthenticatedUser currentUser) {

                List<PatientAppointmentResponse> appointments = appointmentService.getMyAppointments(
                                currentUser.getId());

                return ResponseEntity.ok()
                                .cacheControl(CacheControl.noStore())
                                .body(appointments);
        }

        @PatchMapping("/{appointmentId}/cancel")
        public ResponseEntity<String> cancelAppointment(
                        @PathVariable UUID appointmentId,
                        @AuthenticationPrincipal AuthenticatedUser currentUser) {

                appointmentService.cancelAppointment(
                                currentUser.getId(),
                                appointmentId);

                return ResponseEntity.ok()
                                .cacheControl(CacheControl.noStore())
                                .body("Appointment cancelled successfully.");
        }

}
