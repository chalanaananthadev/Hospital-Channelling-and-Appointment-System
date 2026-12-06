package com.medichannel.realtime;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.medichannel.dto.doctor.DoctorSessionDto;
import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;
import org.junit.jupiter.api.Test;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

class DoctorSessionSerializationTest {
    private final ObjectMapper mapper = new ObjectMapper().findAndRegisterModules()
            .setSerializationInclusion(JsonInclude.Include.NON_NULL);

    private DoctorSessionDto session(Integer serving) {
        return new DoctorSessionDto(UUID.randomUUID(), LocalDate.of(2026, 12, 5),
                LocalTime.of(20, 0), LocalTime.of(21, 0), SessionType.ONLINE,
                null, null, 4, 10, BigDecimal.valueOf(100), 0, SessionStatus.OPEN,
                serving, 0, 0, 0, 0, null);
    }

    @Test void unstartedServingIsExplicitNullWithoutChangingOtherNullFields() throws Exception {
        var json = mapper.readTree(mapper.writeValueAsString(session(null)));
        assertTrue(json.has("nowServing"));
        assertTrue(json.get("nowServing").isNull());
        assertFalse(json.has("roomName"));
        assertFalse(json.has("currentAppointmentId"));
    }

    @Test void calledServingRemainsNumeric() throws Exception {
        var json = mapper.readTree(mapper.writeValueAsString(session(2)));
        assertTrue(json.get("nowServing").isIntegralNumber());
        assertEquals(2, json.get("nowServing").intValue());
    }
}
