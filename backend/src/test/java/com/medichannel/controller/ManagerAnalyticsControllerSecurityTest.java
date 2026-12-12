package com.medichannel.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.medichannel.config.SecurityConfig;
import com.medichannel.dto.analytics.AnalyticsSummaryResponse;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.Role;
import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;
import com.medichannel.exception.ApiException;
import com.medichannel.exception.GlobalExceptionHandler;
import com.medichannel.repository.UserAccountRepository;
import com.medichannel.security.JwtAuthenticationFilter;
import com.medichannel.security.JwtService;
import com.medichannel.security.MedicalPrivacyFilter;
import com.medichannel.security.MedicalPrivacyGuard;
import com.medichannel.security.RestAccessDeniedHandler;
import com.medichannel.security.RestAuthenticationEntryPoint;
import com.medichannel.service.AnalyticsService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.not;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(controllers = ManagerAnalyticsController.class)
@Import({
        SecurityConfig.class,
        JwtAuthenticationFilter.class,
        MedicalPrivacyFilter.class,
        MedicalPrivacyGuard.class,
        RestAuthenticationEntryPoint.class,
        RestAccessDeniedHandler.class,
        GlobalExceptionHandler.class,
        ManagerAnalyticsControllerSecurityTest.JacksonConfig.class
})
@TestPropertySource(properties = {
        "medichannel.cors.allowed-origin=http://localhost:3000"
})
class ManagerAnalyticsControllerSecurityTest {

    @TestConfiguration
    static class JacksonConfig {
        @Bean
        public ObjectMapper objectMapper() {
            ObjectMapper mapper = new ObjectMapper();
            mapper.registerModule(new com.fasterxml.jackson.datatype.jsr310.JavaTimeModule());
            mapper.configure(com.fasterxml.jackson.databind.SerializationFeature.WRITE_DATES_AS_TIMESTAMPS, false);
            return mapper;
        }
    }

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private AnalyticsService analyticsService;

    @MockBean
    private UserAccountRepository userAccountRepository;

    @MockBean
    private JwtService jwtService;

    @BeforeEach
    void setUp() {
        stubAuth("manager-token", Role.MANAGER);
        stubAuth("patient-token", Role.CUSTOMER);
        stubAuth("doctor-token", Role.DOCTOR);
    }

    private void stubAuth(String token, Role role) {
        UUID id = UUID.randomUUID();
        UserAccount user = new UserAccount();
        user.setId(id);
        user.setRole(role);
        user.setActive(true);
        user.setFullName(role.name() + " User");
        user.setEmail(role.name().toLowerCase() + "@lankacare.lk");

        when(jwtService.extractUserId(token)).thenReturn(id);
        when(userAccountRepository.findById(id)).thenReturn(Optional.of(user));
    }

    @Test
    void manager_canAccessAnalyticsSummary_withoutExposingMedicalPrivacyFields() throws Exception {
        AnalyticsSummaryResponse response = new AnalyticsSummaryResponse(
                LocalDate.of(2026, 12, 1),
                LocalDate.of(2026, 12, 12),
                4, 2, 1, 0, 25.0,
                new BigDecimal("6000.00"),
                new BigDecimal("3000.00"),
                1, 1,
                List.of(new AnalyticsSummaryResponse.TypeBreakdown(SessionType.PHYSICAL, 4, new BigDecimal("6000.00"))),
                List.of(new AnalyticsSummaryResponse.TopDoctorMetric(
                        UUID.randomUUID(), "Dr. Nimali Perera", "Cardiology", 4, 2, new BigDecimal("6000.00"), 4.5, 2)),
                List.of(new AnalyticsSummaryResponse.DailyTrend(LocalDate.of(2026, 12, 12), 4, new BigDecimal("6000.00"))),
                List.of(new AnalyticsSummaryResponse.TodaySessionSummary(
                        UUID.randomUUID(), "Dr. Nimali Perera", "Cardiology", SessionType.PHYSICAL,
                        LocalTime.of(9, 0), LocalTime.of(11, 0), "Room 101",
                        SessionStatus.IN_PROGRESS, 4, 20, 2, 16, 0))
        );
        when(analyticsService.getSummary(any(), any())).thenReturn(response);

        mockMvc.perform(get("/api/manager/analytics/summary")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer manager-token"))
                .andExpect(status().isOk())
                .andExpect(header().string(HttpHeaders.CACHE_CONTROL, containsString("no-store")))
                .andExpect(jsonPath("$.totalAppointments").value(4))
                .andExpect(jsonPath("$.topDoctors[0].averageRating").value(4.5))
                .andExpect(content().string(not(containsString("nic"))))
                .andExpect(content().string(not(containsString("diagnosis"))))
                .andExpect(content().string(not(containsString("prescription"))))
                .andExpect(content().string(not(containsString("reasonForVisit"))))
                .andExpect(content().string(not(containsString("password"))));
    }

    @Test
    void patient_and_doctor_and_unauthenticated_areDeniedManagerAnalytics() throws Exception {
        mockMvc.perform(get("/api/manager/analytics/summary"))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/api/manager/analytics/summary")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer patient-token"))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/manager/analytics/doctors")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer doctor-token"))
                .andExpect(status().isForbidden());
    }

    @Test
    void invalidDateRange_returns400BadRequest() throws Exception {
        when(analyticsService.getSummary(LocalDate.of(2026, 12, 12), LocalDate.of(2026, 12, 1)))
                .thenThrow(new ApiException(HttpStatus.BAD_REQUEST, "'from' date cannot be after 'to' date"));

        mockMvc.perform(get("/api/manager/analytics/summary")
                        .param("from", "2026-12-12")
                        .param("to", "2026-12-01")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer manager-token"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("'from' date cannot be after 'to' date"));
    }
}
