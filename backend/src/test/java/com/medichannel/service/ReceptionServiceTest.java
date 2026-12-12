package com.medichannel.service;

import com.medichannel.dto.reception.RecordPaymentRequest;
import com.medichannel.entity.*;
import com.medichannel.enums.*;
import com.medichannel.exception.ApiException;
import com.medichannel.realtime.ConsultationChatLock;
import com.medichannel.realtime.RealtimeSessionEvents;
import com.medichannel.repository.AppointmentRepository;
import com.medichannel.repository.PatientRepository;
import com.medichannel.security.HmacSha256Hasher;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import java.time.LocalDate;
import java.time.LocalTime;
import java.math.BigDecimal;
import java.util.Optional;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class ReceptionServiceTest {
    private final AppointmentRepository appointments = mock(AppointmentRepository.class);
    private final ConsultationChatLock lock = mock(ConsultationChatLock.class);
    private final RealtimeSessionEvents events = mock(RealtimeSessionEvents.class);
    private final ReceptionService service = new ReceptionService(appointments,
            mock(PatientRepository.class), mock(HmacSha256Hasher.class), mock(AppointmentService.class), lock, events);
    private Appointment appointment;
    private ChannelSession session;

    @BeforeEach void setUp() {
        UserAccount patientUser = new UserAccount(); patientUser.setFullName("Synthetic patient");
        Patient patient = new Patient(); patient.setId(UUID.randomUUID()); patient.setUser(patientUser);
        UserAccount doctorUser = new UserAccount(); doctorUser.setFullName("Synthetic doctor");
        Doctor doctor = new Doctor(); doctor.setUser(doctorUser);
        session = new ChannelSession(); session.setId(UUID.randomUUID()); session.setDoctor(doctor);
        session.setSessionType(SessionType.PHYSICAL); session.setStatus(SessionStatus.IN_PROGRESS);
        session.setSessionDate(LocalDate.of(2026, 12, 12)); session.setFee(BigDecimal.valueOf(100));
        appointment = new Appointment(); appointment.setId(UUID.randomUUID()); appointment.setSession(session);
        appointment.setPatient(patient); appointment.setEstimatedTime(LocalTime.of(10, 0));
        appointment.setStatus(AppointmentStatus.BOOKED);
        when(appointments.findById(appointment.getId())).thenReturn(Optional.of(appointment));
        when(appointments.saveAndFlush(appointment)).thenReturn(appointment);
    }

    @Test void arrivalReadsAfterLifecycleLockAndRefreshesAfterSuccessfulSave() {
        var result = service.markArrived(appointment.getId());
        assertEquals(AppointmentStatus.ARRIVED, result.status());
        var order = inOrder(lock, appointments, events);
        order.verify(lock).appointment(appointment.getId());
        order.verify(appointments).findById(appointment.getId());
        order.verify(appointments).saveAndFlush(appointment);
        order.verify(events).refreshAfterCommit(session.getId());
    }

    @Test void cancellationCommittedBeforeLockIsRecheckedInsteadOfRevivingTheVisit() {
        doAnswer(call -> { appointment.setStatus(AppointmentStatus.CANCELLED); return null; })
                .when(lock).appointment(appointment.getId());
        assertEquals(HttpStatus.CONFLICT,
                assertThrows(ApiException.class, () -> service.markArrived(appointment.getId())).getStatus());
        verify(appointments, never()).saveAndFlush(any()); verifyNoInteractions(events);
    }

    @Test void paymentReadsCompletedStateUnderTheLockWithoutUndoingCompletion() {
        doAnswer(call -> { appointment.setStatus(AppointmentStatus.COMPLETED); return null; })
                .when(lock).appointment(appointment.getId());
        var result = service.recordPayment(appointment.getId(), new RecordPaymentRequest(PaymentStatus.PAID, PaymentMethod.CASH));
        assertEquals(AppointmentStatus.COMPLETED, result.status());
        assertEquals(PaymentStatus.PAID, result.paymentStatus());
        var order = inOrder(lock, appointments, events);
        order.verify(lock).appointment(appointment.getId());
        order.verify(appointments).findById(appointment.getId());
        order.verify(appointments).saveAndFlush(appointment);
        order.verify(events).refreshAfterCommit(session.getId());
    }

    @Test void paymentRejectsCancellationCommittedBeforeTheLock() {
        doAnswer(call -> { appointment.setStatus(AppointmentStatus.CANCELLED); return null; })
                .when(lock).appointment(appointment.getId());
        assertThrows(ApiException.class, () -> service.recordPayment(appointment.getId(),
                new RecordPaymentRequest(PaymentStatus.PAID, PaymentMethod.CARD)));
        verify(appointments, never()).saveAndFlush(any()); verifyNoInteractions(events);
    }

    @Test void onlineAppointmentsCannotBePhysicallyCheckedIn() {
        session.setSessionType(SessionType.ONLINE);
        assertEquals(HttpStatus.BAD_REQUEST,
                assertThrows(ApiException.class, () -> service.markArrived(appointment.getId())).getStatus());
        verify(appointments, never()).saveAndFlush(any()); verifyNoInteractions(events);
    }

    @Test void completedAndCancelledSessionsCannotAcceptArrivals() {
        for (var state : new SessionStatus[]{SessionStatus.COMPLETED, SessionStatus.CANCELLED}) {
            session.setStatus(state);
            assertThrows(ApiException.class, () -> service.markArrived(appointment.getId()));
        }
        verify(appointments, never()).saveAndFlush(any()); verifyNoInteractions(events);
    }

    @Test void failedSaveDoesNotRequestALiveRefresh() {
        when(appointments.saveAndFlush(appointment)).thenThrow(new IllegalStateException("Synthetic failure"));
        assertThrows(IllegalStateException.class, () -> service.markArrived(appointment.getId()));
        verifyNoInteractions(events);
    }
}
