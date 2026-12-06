package com.medichannel.service;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.medichannel.dto.appointment.PatientAppointmentResponse;
import com.medichannel.entity.*;
import com.medichannel.enums.*;
import com.medichannel.repository.*;
import org.junit.jupiter.api.Test;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.transaction.annotation.*;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class PatientQueuePositionTest {
    final AppointmentRepository appointments = mock(AppointmentRepository.class);
    final AppointmentService service = new AppointmentService(appointments, mock(ChannelSessionRepository.class),
            mock(PatientRepository.class), mock(ApplicationEventPublisher.class));
    final UUID owner = UUID.randomUUID();

    record Row(UUID sessionId, UUID appointmentId, int number, AppointmentStatus status)
            implements AppointmentRepository.QueuePositionRow {
        public UUID getSessionId() { return sessionId; }
        public UUID getAppointmentId() { return appointmentId; }
        public int getAppointmentNumber() { return number; }
        public AppointmentStatus getStatus() { return status; }
    }
    ChannelSession session(SessionType type, SessionStatus status) {
        var user = new UserAccount(); user.setFullName("Synthetic doctor");
        var spec = new Specialisation(); spec.setName("Synthetic specialisation");
        var doctor = new Doctor(); doctor.setUser(user); doctor.setSpecialisation(spec);
        var s = new ChannelSession(); s.setId(UUID.randomUUID()); s.setDoctor(doctor);
        s.setSessionType(type); s.setStatus(status); s.setDelayMinutes(7); return s;
    }
    Appointment target(ChannelSession session, int number, AppointmentStatus status) {
        var a = new Appointment(); a.setId(UUID.randomUUID()); a.setSession(session);
        a.setAppointmentNumber(number); a.setAppointmentType(session.getSessionType()); a.setStatus(status); return a;
    }
    Row row(ChannelSession s, int number, AppointmentStatus status) { return new Row(s.getId(), UUID.randomUUID(), number, status); }
    PatientAppointmentResponse read(Appointment target, Row... queue) {
        when(appointments.findMyAppointments(owner)).thenReturn(List.of(target));
        if (target.getSession().getStatus() == SessionStatus.IN_PROGRESS
                && target.getStatus() == (target.getAppointmentType() == SessionType.PHYSICAL ? AppointmentStatus.ARRIVED : AppointmentStatus.BOOKED))
            when(appointments.findQueuePositions(Set.of(target.getSession().getId()))).thenReturn(List.of(queue));
        return service.getMyAppointments(owner).getFirst();
    }
    @Test void countsActualOnlineEntriesNotNumberGaps() {
        var s = session(SessionType.ONLINE, SessionStatus.IN_PROGRESS);
        assertEquals(2, read(target(s,8,AppointmentStatus.BOOKED), row(s,4,AppointmentStatus.IN_CONSULTATION),
                row(s,5,AppointmentStatus.CANCELLED),row(s,6,AppointmentStatus.NO_SHOW),row(s,7,AppointmentStatus.BOOKED),
                row(s,2,AppointmentStatus.COMPLETED),row(s,9,AppointmentStatus.BOOKED)).patientsBeforeMe());
    }
    @Test void countsCurrentlyConsultingHigherNumberAfterOutOfOrderCall() {
        var s = session(SessionType.ONLINE, SessionStatus.IN_PROGRESS); s.setNowServing(8);
        assertEquals(2, read(target(s,5,AppointmentStatus.BOOKED),row(s,8,AppointmentStatus.IN_CONSULTATION),
                row(s,2,AppointmentStatus.BOOKED),row(s,7,AppointmentStatus.BOOKED)).patientsBeforeMe());
    }
    @Test void physicalCountsArrivedButNotUncheckedBooked() {
        var s = session(SessionType.PHYSICAL, SessionStatus.IN_PROGRESS);
        assertEquals(2, read(target(s,8,AppointmentStatus.ARRIVED),row(s,1,AppointmentStatus.BOOKED),
                row(s,2,AppointmentStatus.ARRIVED),row(s,9,AppointmentStatus.IN_CONSULTATION),
                row(s,7,AppointmentStatus.NO_SHOW)).patientsBeforeMe());
    }
    @Test void uncheckedPhysicalPatientHasNoPositionAndDoesNotReadQueue() {
        var s = session(SessionType.PHYSICAL,SessionStatus.IN_PROGRESS);
        assertNull(read(target(s,4,AppointmentStatus.BOOKED)).patientsBeforeMe());
        verify(appointments,never()).findQueuePositions(anyCollection());
    }
    @Test void ownEntryAndOtherSessionsCannotInflateCount() {
        var s = session(SessionType.ONLINE,SessionStatus.IN_PROGRESS);var target=target(s,4,AppointmentStatus.BOOKED);
        var other = session(SessionType.ONLINE,SessionStatus.IN_PROGRESS);
        assertEquals(0,read(target,new Row(s.getId(),target.getId(),1,AppointmentStatus.IN_CONSULTATION),
                row(other,1,AppointmentStatus.BOOKED)).patientsBeforeMe());
    }
    @Test void emptyQueueReturnsTrueZero() {
        var s=session(SessionType.ONLINE,SessionStatus.IN_PROGRESS);
        assertEquals(0,read(target(s,1,AppointmentStatus.BOOKED)).patientsBeforeMe());
    }
    @Test void ownConsultationIsZeroWithoutAnotherQueueRead() {
        var s=session(SessionType.ONLINE,SessionStatus.IN_PROGRESS);
        assertEquals(0,read(target(s,1,AppointmentStatus.IN_CONSULTATION)).patientsBeforeMe());
        verify(appointments,never()).findQueuePositions(anyCollection());
    }
    @Test void terminalAppointmentsHaveNoPosition() {
        for(var status:List.of(AppointmentStatus.COMPLETED,AppointmentStatus.CANCELLED,AppointmentStatus.NO_SHOW)) {
            var s=session(SessionType.ONLINE,SessionStatus.IN_PROGRESS);
            assertNull(read(target(s,4,status)).patientsBeforeMe());
        }
        verify(appointments,never()).findQueuePositions(anyCollection());
    }
    @Test void unstartedAndClosedSessionsHaveNoPosition() {
        for(var status:List.of(SessionStatus.SCHEDULED,SessionStatus.OPEN,SessionStatus.CANCELLED,SessionStatus.COMPLETED))
            assertNull(read(target(session(SessionType.ONLINE,status),4,AppointmentStatus.BOOKED)).patientsBeforeMe());
        verify(appointments,never()).findQueuePositions(anyCollection());
    }
    @Test void multipleOwnedCardsUseSingleBatchAndKeepIndependentCounts() {
        var a=session(SessionType.ONLINE,SessionStatus.IN_PROGRESS); var b=session(SessionType.PHYSICAL,SessionStatus.IN_PROGRESS);
        when(appointments.findMyAppointments(owner)).thenReturn(List.of(target(a,3,AppointmentStatus.BOOKED),target(b,4,AppointmentStatus.ARRIVED)));
        when(appointments.findQueuePositions(Set.of(a.getId(),b.getId()))).thenReturn(List.of(row(a,1,AppointmentStatus.BOOKED)));
        var rows=service.getMyAppointments(owner);assertEquals(1,rows.get(0).patientsBeforeMe());assertEquals(0,rows.get(1).patientsBeforeMe());
        verify(appointments,times(1)).findQueuePositions(anyCollection());
    }
    @Test void emptyOwnedListDoesNotReadAnyoneElsesQueue() {
        when(appointments.findMyAppointments(owner)).thenReturn(List.of());assertTrue(service.getMyAppointments(owner).isEmpty());
        verify(appointments,never()).findQueuePositions(anyCollection());
    }
    @Test void privateResponseKeepsExplicitNullAndZeroEvenWithGlobalNonNull() throws Exception {
        var mapper=new ObjectMapper().findAndRegisterModules().setSerializationInclusion(JsonInclude.Include.NON_NULL);
        var a=target(session(SessionType.ONLINE,SessionStatus.OPEN),1,AppointmentStatus.BOOKED);
        var json=mapper.valueToTree(read(a));assertTrue(json.has("patientsBeforeMe"));assertTrue(json.get("patientsBeforeMe").isNull());
        assertTrue(json.get("nowServing").isNull());assertEquals("OPEN",json.get("sessionStatus").asText());assertEquals(7,json.get("delayMinutes").asInt());
        a.getSession().setStatus(SessionStatus.IN_PROGRESS);a.setStatus(AppointmentStatus.IN_CONSULTATION);
        assertEquals(0,mapper.valueToTree(read(a)).get("patientsBeforeMe").asInt());
    }
    @Test void readsConsistentRepeatableReadSnapshot() throws Exception {
        var tx=AppointmentService.class.getMethod("getMyAppointments",UUID.class).getAnnotation(Transactional.class);
        assertTrue(tx.readOnly());assertEquals(Isolation.REPEATABLE_READ,tx.isolation());
    }
}
