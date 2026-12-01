
package com.medichannel.controller;

import com.medichannel.dto.appointment.PatientAppointmentResponse;
import org.springframework.web.bind.annotation.GetMapping;
import java.util.List;

import com.medichannel.dto.appointment.BookingRequest;
import com.medichannel.dto.appointment.BookingResponse;
import com.medichannel.security.AuthenticatedUser;
import com.medichannel.service.AppointmentService;
import jakarta.validation.Valid;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/patient/appointments")
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(
            AppointmentService appointmentService
    ) {
        this.appointmentService = appointmentService;
    }

    @PostMapping("/book")
    public ResponseEntity<BookingResponse> bookAppointment(
            @Valid @RequestBody BookingRequest request,
            @AuthenticationPrincipal AuthenticatedUser currentUser
    ) {

        BookingResponse response =
                appointmentService.bookAppointment(
                        currentUser.getId(),
                        request
                );

        return ResponseEntity.status(HttpStatus.CREATED)
                .cacheControl(CacheControl.noStore())
                .body(response);
    }


    @GetMapping
    public ResponseEntity<List<PatientAppointmentResponse>> getMyAppointments(
            @AuthenticationPrincipal AuthenticatedUser currentUser
    ) {

        List<PatientAppointmentResponse> appointments =
                appointmentService.getMyAppointments(currentUser.getId());

        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(appointments);
    }

}
