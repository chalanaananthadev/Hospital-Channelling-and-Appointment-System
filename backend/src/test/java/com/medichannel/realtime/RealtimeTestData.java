package com.medichannel.realtime;

import com.medichannel.entity.*;
import com.medichannel.enums.*;
import com.medichannel.repository.*;
import java.lang.reflect.Proxy;
import java.util.*;

/** Small repository fixtures: no database or Mockito agent is needed. */
class RealtimeTestData {
    static final String SECRET = "TEST_ONLY_REALTIME_SIGNING_SECRET_NOT_FOR_PRODUCTION_123456";
    final Map<UUID, UserAccount> accounts = new HashMap<>();
    final Map<UUID, Appointment> appointments = new HashMap<>();
    final UserAccount patient = account(Role.CUSTOMER);
    final UserAccount doctor = account(Role.DOCTOR);
    final Appointment appointment = appointment();
    final UserAccountRepository users = repository(UserAccountRepository.class, accounts, "findById");
    final AppointmentRepository bookings = repository(AppointmentRepository.class, appointments, "findWithDetailsById");

    UserAccount account(Role role) {
        UserAccount user = new UserAccount();
        user.setId(UUID.randomUUID()); user.setRole(role); user.setActive(true);
        accounts.put(user.getId(), user);
        return user;
    }

    private Appointment appointment() {
        Patient person = new Patient(); person.setUser(patient);
        Doctor clinician = new Doctor(); clinician.setUser(doctor);
        ChannelSession session = new ChannelSession(); session.setDoctor(clinician);
        Appointment item = new Appointment(); item.setId(UUID.randomUUID());
        item.setPatient(person); item.setSession(session); item.setAppointmentType(SessionType.ONLINE);
        appointments.put(item.getId(), item);
        return item;
    }

    @SuppressWarnings("unchecked")
    private static <T> T repository(Class<T> type, Map<UUID, ?> data, String supported) {
        return (T) Proxy.newProxyInstance(type.getClassLoader(), new Class<?>[]{type}, (proxy, method, args) -> {
            if (method.getName().equals(supported)) return Optional.ofNullable(data.get(args[0]));
            if (method.getName().equals("toString")) return "In-memory " + type.getSimpleName();
            if (method.getName().equals("hashCode")) return System.identityHashCode(proxy);
            if (method.getName().equals("equals")) return proxy == args[0];
            throw new UnsupportedOperationException(method.getName());
        });
    }
}
