package com.medichannel.realtime;

import com.medichannel.entity.Appointment;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.Role;
import com.medichannel.enums.SessionType;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.AppointmentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Shared participant check with no dependency on messaging infrastructure. */
@Service
public class ChatAccessService {
    private final AppointmentRepository appointments;

    public ChatAccessService(AppointmentRepository appointments) {
        this.appointments = appointments;
    }

    @Transactional(readOnly = true)
    public Appointment authorize(java.util.UUID appointmentId, UserAccount actor) {
        if (actor == null) throw new AccessDeniedException("This consultation is private");
        Appointment appointment = appointments.findWithDetailsById(appointmentId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Appointment not found"));
        boolean patient = actor.getRole() == Role.CUSTOMER
                && appointment.getPatient().getUser().getId().equals(actor.getId());
        boolean doctor = actor.getRole() == Role.DOCTOR
                && appointment.getSession().getDoctor().getUser().getId().equals(actor.getId());
        if (!patient && !doctor) throw new AccessDeniedException("This consultation is private");
        if (appointment.getAppointmentType() != SessionType.ONLINE) {
            throw new ApiException(HttpStatus.CONFLICT, "Chat is available for online appointments only");
        }
        return appointment;
    }
}
