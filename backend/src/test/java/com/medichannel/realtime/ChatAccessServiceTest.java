package com.medichannel.realtime;

import com.medichannel.enums.*;
import com.medichannel.exception.ApiException;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.EnumSource;
import org.springframework.security.access.AccessDeniedException;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class ChatAccessServiceTest {
    private final RealtimeTestData data = new RealtimeTestData();
    private final ChatAccessService access = new ChatAccessService(data.bookings);

    @Test void patientAndAssignedDoctorCanAccessOnlineAppointment() {
        assertSame(data.appointment, access.authorize(data.appointment.getId(), data.patient));
        assertSame(data.appointment, access.authorize(data.appointment.getId(), data.doctor));
    }
    @ParameterizedTest @EnumSource(Role.class)
    void unrelatedAccountsCannotAccessChatRegardlessOfRole(Role role) {
        assertThrows(AccessDeniedException.class,
                () -> access.authorize(data.appointment.getId(), data.account(role)));
    }
    @Test void evenMatchingPatientIdDoesNotBypassRoleCheck() {
        data.patient.setRole(Role.ADMIN);
        assertThrows(AccessDeniedException.class, () -> access.authorize(data.appointment.getId(), data.patient));
    }
    @Test void physicalAppointmentHasNoChat() {
        data.appointment.setAppointmentType(SessionType.PHYSICAL);
        assertThrows(ApiException.class, () -> access.authorize(data.appointment.getId(), data.patient));
    }
    @Test void missingAppointmentIsRejected() {
        assertThrows(ApiException.class, () -> access.authorize(UUID.randomUUID(), data.patient));
    }
    @Test void missingActorIsRejected() {
        assertThrows(AccessDeniedException.class, () -> access.authorize(data.appointment.getId(), null));
    }
    @Test void chatServiceDelegatesToTheSameAccessRule() {
        ChatService chat = new ChatService(data.bookings, null, null, access, null, null);
        assertSame(data.appointment, chat.authorize(data.appointment.getId(), data.patient));
        assertThrows(AccessDeniedException.class,
                () -> chat.authorize(data.appointment.getId(), data.account(Role.MANAGER)));
    }
}
