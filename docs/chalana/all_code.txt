# MEDICHANNEL - COMPLETE MONOREPO SOURCE CODE & ARCHITECTURE ARCHIVE
# Lanka Care Hospital, Colombo | IT404050 Full Stack Development Assignment 2
# Author / Group Leader: Chalana Ananthadev (Member 1: Architecture, Security, Caching, Infra)
# Date: 2026-12-02T18:25:12.642Z
# Total Files Included: 202

================================================================================
TABLE OF CONTENTS (202 FILES)
================================================================================
  1. .env.example
  2. .github/modernize/java-upgrade/.gitignore
  3. .github/workflows/ci.yml
  4. .gitignore
  5. backend/.dockerignore
  6. backend/.env.example
  7. backend/Dockerfile
  8. backend/pom.xml
  9. backend/src/main/java/com/medichannel/bootstrap/DataSeeder.java
 10. backend/src/main/java/com/medichannel/config/CacheConfig.java
 11. backend/src/main/java/com/medichannel/config/SecurityConfig.java
 12. backend/src/main/java/com/medichannel/config/WebMvcConfig.java
 13. backend/src/main/java/com/medichannel/config/WebSocketConfig.java
 14. backend/src/main/java/com/medichannel/controller/AppointmentController.java
 15. backend/src/main/java/com/medichannel/controller/AuthController.java
 16. backend/src/main/java/com/medichannel/controller/ClinicalGuardController.java
 17. backend/src/main/java/com/medichannel/controller/ConsultationController.java
 18. backend/src/main/java/com/medichannel/controller/DoctorWorkspaceController.java
 19. backend/src/main/java/com/medichannel/controller/HealthController.java
 20. backend/src/main/java/com/medichannel/controller/ManagerCatalogController.java
 21. backend/src/main/java/com/medichannel/controller/ManagerSessionController.java
 22. backend/src/main/java/com/medichannel/controller/PublicCatalogController.java
 23. backend/src/main/java/com/medichannel/controller/PublicSessionController.java
 24. backend/src/main/java/com/medichannel/dto/appointment/BookingRequest.java
 25. backend/src/main/java/com/medichannel/dto/appointment/BookingResponse.java
 26. backend/src/main/java/com/medichannel/dto/appointment/PatientAppointmentResponse.java
 27. backend/src/main/java/com/medichannel/dto/auth/AuthResponse.java
 28. backend/src/main/java/com/medichannel/dto/auth/ChangePasswordRequest.java
 29. backend/src/main/java/com/medichannel/dto/auth/LoginRequest.java
 30. backend/src/main/java/com/medichannel/dto/auth/MeResponse.java
 31. backend/src/main/java/com/medichannel/dto/auth/RegisterPatientRequest.java
 32. backend/src/main/java/com/medichannel/dto/catalog/NoticeDto.java
 33. backend/src/main/java/com/medichannel/dto/catalog/PublicDoctorDto.java
 34. backend/src/main/java/com/medichannel/dto/catalog/SpecialisationDto.java
 35. backend/src/main/java/com/medichannel/dto/common/ApiError.java
 36. backend/src/main/java/com/medichannel/dto/common/PageResponse.java
 37. backend/src/main/java/com/medichannel/dto/consultation/ConsultationResponse.java
 38. backend/src/main/java/com/medichannel/dto/consultation/ConsultationUpsertRequest.java
 39. backend/src/main/java/com/medichannel/dto/doctor/DoctorSessionDto.java
 40. backend/src/main/java/com/medichannel/dto/doctor/DoctorSessionQueueDto.java
 41. backend/src/main/java/com/medichannel/dto/doctor/QueueAppointmentDto.java
 42. backend/src/main/java/com/medichannel/dto/manager/DoctorCreateRequest.java
 43. backend/src/main/java/com/medichannel/dto/manager/DoctorResponse.java
 44. backend/src/main/java/com/medichannel/dto/manager/DoctorUpdateRequest.java
 45. backend/src/main/java/com/medichannel/dto/manager/DoctorUserOptionDto.java
 46. backend/src/main/java/com/medichannel/dto/manager/RoomRequest.java
 47. backend/src/main/java/com/medichannel/dto/manager/RoomResponse.java
 48. backend/src/main/java/com/medichannel/dto/manager/SpecialisationRequest.java
 49. backend/src/main/java/com/medichannel/dto/manager/SpecialisationResponse.java
 50. backend/src/main/java/com/medichannel/dto/manager/StatusUpdateRequest.java
 51. backend/src/main/java/com/medichannel/dto/session/PublicSessionDto.java
 52. backend/src/main/java/com/medichannel/dto/session/SessionCreateRequest.java
 53. backend/src/main/java/com/medichannel/dto/session/SessionDelayRequest.java
 54. backend/src/main/java/com/medichannel/dto/session/SessionResponse.java
 55. backend/src/main/java/com/medichannel/dto/session/SessionStatusUpdateRequest.java
 56. backend/src/main/java/com/medichannel/dto/session/SessionUpdateRequest.java
 57. backend/src/main/java/com/medichannel/entity/AppNotification.java
 58. backend/src/main/java/com/medichannel/entity/Appointment.java
 59. backend/src/main/java/com/medichannel/entity/AuditLog.java
 60. backend/src/main/java/com/medichannel/entity/ChannelSession.java
 61. backend/src/main/java/com/medichannel/entity/ChatMessage.java
 62. backend/src/main/java/com/medichannel/entity/Consultation.java
 63. backend/src/main/java/com/medichannel/entity/Doctor.java
 64. backend/src/main/java/com/medichannel/entity/Feedback.java
 65. backend/src/main/java/com/medichannel/entity/Notice.java
 66. backend/src/main/java/com/medichannel/entity/Patient.java
 67. backend/src/main/java/com/medichannel/entity/Room.java
 68. backend/src/main/java/com/medichannel/entity/Specialisation.java
 69. backend/src/main/java/com/medichannel/entity/UserAccount.java
 70. backend/src/main/java/com/medichannel/enums/AppointmentStatus.java
 71. backend/src/main/java/com/medichannel/enums/AuditAction.java
 72. backend/src/main/java/com/medichannel/enums/FeedbackStatus.java
 73. backend/src/main/java/com/medichannel/enums/Gender.java
 74. backend/src/main/java/com/medichannel/enums/NotificationType.java
 75. backend/src/main/java/com/medichannel/enums/PaymentMethod.java
 76. backend/src/main/java/com/medichannel/enums/PaymentStatus.java
 77. backend/src/main/java/com/medichannel/enums/Role.java
 78. backend/src/main/java/com/medichannel/enums/SessionStatus.java
 79. backend/src/main/java/com/medichannel/enums/SessionType.java
 80. backend/src/main/java/com/medichannel/event/QueueUpdatedEvent.java
 81. backend/src/main/java/com/medichannel/event/SessionChangedEvent.java
 82. backend/src/main/java/com/medichannel/exception/ApiException.java
 83. backend/src/main/java/com/medichannel/exception/GlobalExceptionHandler.java
 84. backend/src/main/java/com/medichannel/MediChannelApplication.java
 85. backend/src/main/java/com/medichannel/repository/AppNotificationRepository.java
 86. backend/src/main/java/com/medichannel/repository/AppointmentRepository.java
 87. backend/src/main/java/com/medichannel/repository/AuditLogRepository.java
 88. backend/src/main/java/com/medichannel/repository/ChannelSessionRepository.java
 89. backend/src/main/java/com/medichannel/repository/ChatMessageRepository.java
 90. backend/src/main/java/com/medichannel/repository/ConsultationRepository.java
 91. backend/src/main/java/com/medichannel/repository/DoctorRepository.java
 92. backend/src/main/java/com/medichannel/repository/FeedbackRepository.java
 93. backend/src/main/java/com/medichannel/repository/NoticeRepository.java
 94. backend/src/main/java/com/medichannel/repository/PatientRepository.java
 95. backend/src/main/java/com/medichannel/repository/RoomRepository.java
 96. backend/src/main/java/com/medichannel/repository/SpecialisationRepository.java
 97. backend/src/main/java/com/medichannel/repository/UserAccountRepository.java
 98. backend/src/main/java/com/medichannel/security/AesGcmAttributeConverter.java
 99. backend/src/main/java/com/medichannel/security/AuthenticatedUser.java
100. backend/src/main/java/com/medichannel/security/EncryptionService.java
101. backend/src/main/java/com/medichannel/security/HmacSha256Hasher.java
102. backend/src/main/java/com/medichannel/security/JwtAuthenticationFilter.java
103. backend/src/main/java/com/medichannel/security/JwtService.java
104. backend/src/main/java/com/medichannel/security/MedicalPrivacyFilter.java
105. backend/src/main/java/com/medichannel/security/MedicalPrivacyGuard.java
106. backend/src/main/java/com/medichannel/security/RestAccessDeniedHandler.java
107. backend/src/main/java/com/medichannel/security/RestAuthenticationEntryPoint.java
108. backend/src/main/java/com/medichannel/service/AppointmentService.java
109. backend/src/main/java/com/medichannel/service/AuditService.java
110. backend/src/main/java/com/medichannel/service/AuthService.java
111. backend/src/main/java/com/medichannel/service/ChannelSessionService.java
112. backend/src/main/java/com/medichannel/service/ConsultationService.java
113. backend/src/main/java/com/medichannel/service/DoctorWorkspaceService.java
114. backend/src/main/java/com/medichannel/service/ManagerCatalogService.java
115. backend/src/main/java/com/medichannel/service/PublicCatalogService.java
116. backend/src/main/java/com/medichannel/service/PublicDoctorCatalogCache.java
117. backend/src/main/java/com/medichannel/validation/SlmcNumber.java
118. backend/src/main/java/com/medichannel/validation/SlmcNumberValidator.java
119. backend/src/main/java/com/medichannel/validation/SriLankanNic.java
120. backend/src/main/java/com/medichannel/validation/SriLankanNicValidator.java
121. backend/src/main/java/com/medichannel/validation/SriLankanPhone.java
122. backend/src/main/java/com/medichannel/validation/SriLankanPhoneValidator.java
123. backend/src/main/java/com/medichannel/validation/StrongPassword.java
124. backend/src/main/java/com/medichannel/validation/StrongPasswordValidator.java
125. backend/src/main/resources/application.yml
126. backend/src/main/resources/db/schema.sql
127. backend/src/main/resources/db/seed-data.sql
128. backend/src/test/java/com/medichannel/exception/GlobalExceptionHandlerTest.java
129. backend/src/test/java/com/medichannel/security/AesGcmAttributeConverterTest.java
130. backend/src/test/java/com/medichannel/security/EncryptionServiceTest.java
131. backend/src/test/java/com/medichannel/security/HmacSha256HasherTest.java
132. backend/src/test/java/com/medichannel/security/JwtServiceTest.java
133. backend/src/test/java/com/medichannel/security/MedicalPrivacyGuardTest.java
134. backend/src/test/java/com/medichannel/security/SecurityIntegrationTest.java
135. backend/src/test/java/com/medichannel/service/AuthServiceTest.java
136. backend/src/test/java/com/medichannel/service/ChannelSessionCacheEvictionTest.java
137. backend/src/test/java/com/medichannel/service/ChannelSessionServiceTest.java
138. backend/src/test/java/com/medichannel/service/ConsultationServiceTest.java
139. backend/src/test/java/com/medichannel/service/DoctorWorkspaceServiceTest.java
140. backend/src/test/java/com/medichannel/service/ManagerCatalogCacheEvictionTest.java
141. backend/src/test/java/com/medichannel/service/ManagerCatalogServiceTest.java
142. backend/src/test/java/com/medichannel/service/PublicCatalogServiceCacheTest.java
143. backend/src/test/java/com/medichannel/validation/SlmcNumberValidatorTest.java
144. backend/src/test/resources/application-test.yml
145. backend/src/test/resources/application.yml
146. database/schema.sql
147. database/seed-data.sql
148. docker-compose.yml
149. docs/ai-usage-declaration.md
150. docs/architecture.md
151. docs/audit-log-immutability-verification.md
152. docs/erd.md
153. docs/pgadmin-setup-guide.md
154. docs/security-evidence-checklist.md
155. docs/websocket-security-contract.md
156. frontend/.dockerignore
157. frontend/.env.example
158. frontend/Dockerfile
159. frontend/next-env.d.ts
160. frontend/next.config.ts
161. frontend/package.json
162. frontend/src/app/(public)/change-password/page.tsx
163. frontend/src/app/(public)/doctors/page.tsx
164. frontend/src/app/(public)/login/page.tsx
165. frontend/src/app/(public)/page.tsx
166. frontend/src/app/(public)/register/page.tsx
167. frontend/src/app/admin/page.tsx
168. frontend/src/app/api/auth/change-password/route.ts
169. frontend/src/app/api/auth/login/route.ts
170. frontend/src/app/api/auth/logout/route.ts
171. frontend/src/app/api/auth/me/route.ts
172. frontend/src/app/api/auth/register/route.ts
173. frontend/src/app/api/proxy/[...path]/route.ts
174. frontend/src/app/doctor/page.tsx
175. frontend/src/app/globals.css
176. frontend/src/app/layout.tsx
177. frontend/src/app/manager/page.tsx
178. frontend/src/app/patient/appointments/page.tsx
179. frontend/src/app/patient/page.tsx
180. frontend/src/components/doctor/ConsultationPad.tsx
181. frontend/src/components/doctor/DoctorCockpit.tsx
182. frontend/src/components/LogoutButton.tsx
183. frontend/src/components/manager/DoctorsTab.tsx
184. frontend/src/components/manager/ManagerPortal.tsx
185. frontend/src/components/manager/RoomsTab.tsx
186. frontend/src/components/manager/SessionsTab.tsx
187. frontend/src/components/manager/SpecialisationsTab.tsx
188. frontend/src/components/NoticeBanner.tsx
189. frontend/src/components/portal/FeedbackStates.tsx
190. frontend/src/components/portal/Modal.tsx
191. frontend/src/components/portal/PaginationBar.tsx
192. frontend/src/components/portal/StatusBadge.tsx
193. frontend/src/components/PublicDoctorSearch.tsx
194. frontend/src/components/SiteHeader.tsx
195. frontend/src/lib/api.ts
196. frontend/src/lib/cookies.ts
197. frontend/src/lib/portalClient.ts
198. frontend/src/middleware.ts
199. frontend/src/styles/portal.css
200. frontend/src/types/portal.ts
201. frontend/tsconfig.json
202. README.md



================================================================================
FILE: .env.example
================================================================================

# ==============================================================================
# MediChannel Hospital System - Environment Configuration Template
# ==============================================================================
# IMPORTANT: Never commit actual secret values to version control.
# Copy this file to .env and provide generated secrets before running.

# Database Configuration (PostgreSQL / Neon DB)
DATABASE_URL=jdbc:postgresql://localhost:5432/medichannel?sslmode=disable
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=CHANGE_ME_DATABASE_PASSWORD

# Security & Cryptography Keys
# AES_256_KEY: Base64-encoded 32-byte key (Generate via: openssl rand -base64 32)
AES_256_KEY=CHANGE_ME_base64_32_bytes

# HMAC_SHA256_KEY: Base64-encoded 32-byte key (Generate via: openssl rand -base64 32)
HMAC_SHA256_KEY=CHANGE_ME_base64_32_bytes

# JWT Secret: Base64-encoded secret of at least 48 bytes (Generate via: openssl rand -base64 48)
JWT_SECRET=CHANGE_ME_base64_48_bytes
JWT_EXPIRATION_MS=28800000

# Initial System Administrator Credentials
ADMIN_EMAIL=admin@lankacare.lk
ADMIN_PASSWORD=CHANGE_ME_ADMIN_PASSWORD_StrongP@ss1
ADMIN_FULL_NAME=System Administrator

# Demo Data Seeding
# Set SEED_DEMO=true to seed initial doctor, manager, patient and appointments
SEED_DEMO=false
# Required if SEED_DEMO=true
SEED_PASSWORD=CHANGE_ME_DEMO_SEED_PASSWORD_StrongP@ss1

# Service Ports and URLs
FRONTEND_URL=http://localhost:3000
API_URL=http://localhost:8080
PORT=8080
COOKIE_SECURE=false

# Cache Settings
PUBLIC_CACHE_TTL_SECONDS=120


================================================================================
FILE: .github/modernize/java-upgrade/.gitignore
================================================================================


**/*


================================================================================
FILE: .github/workflows/ci.yml
================================================================================

name: CI Pipeline

on:
  push:
    branches: [main, develop, chalana, feature/*]
  pull_request:
    branches: [main, develop, chalana]

jobs:
  backend-test:
    name: Backend Build & Tests
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Set up JDK 21
        uses: actions/setup-java@v4
        with:
          java-version: '21'
          distribution: 'temurin'
          cache: maven

      - name: Generate throwaway runtime test secrets
        run: |
          echo "AES_256_KEY=$(openssl rand -base64 32)" >> $GITHUB_ENV
          echo "HMAC_SHA256_KEY=$(openssl rand -base64 32)" >> $GITHUB_ENV
          echo "JWT_SECRET=$(openssl rand -base64 48)" >> $GITHUB_ENV
          echo "ADMIN_PASSWORD=$(openssl rand -hex 16)A#1" >> $GITHUB_ENV
          echo "DATABASE_PASSWORD=$(openssl rand -hex 16)" >> $GITHUB_ENV

      - name: Build and Run Unit Tests
        working-directory: ./backend
        run: mvn clean test -B

  frontend-build:
    name: Frontend Typecheck & Build
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Set up Node.js 22
        uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: 'npm'
          cache-dependency-path: './frontend/package.json'

      - name: Install Dependencies
        working-directory: ./frontend
        run: npm install

      - name: Build Next.js
        working-directory: ./frontend
        run: npm run build
        env:
          API_URL: http://localhost:8080
          COOKIE_SECURE: 'false'


================================================================================
FILE: .gitignore
================================================================================

# Secrets & Environment variables
.env
.env.*
!.env.example
backend/.env
backend/.env.*
!backend/.env.example
frontend/.env
frontend/.env.local
frontend/.env.*.local
!frontend/.env.example
*.pem
*.p12
credentials*
secrets/

# Build outputs
target/
backend/target/
node_modules/
frontend/node_modules/
.next/
frontend/.next/
frontend/out/
frontend/.turbo/

# Java / Maven
*.class
*.jar
*.war
hs_err_pid*

# Logs
*.log
npm-debug.log*
yarn-error.log*
coverage/
.nyc_output/

# IDE / Editor configuration
.idea/
backend/.idea/
.vscode/
*.iml
.DS_Store
Thumbs.db


================================================================================
FILE: backend/.dockerignore
================================================================================

target/
.mvn/
*.iml
.idea/
.vscode/
.git
.gitignore
*.log


================================================================================
FILE: backend/.env.example
================================================================================

# ==============================================================================
# MediChannel Backend - Environment Configuration Template
# ==============================================================================
DATABASE_URL=jdbc:postgresql://localhost:5432/medichannel?sslmode=disable
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=CHANGE_ME_DATABASE_PASSWORD

# Generate via: openssl rand -base64 48
JWT_SECRET=CHANGE_ME_base64_48_bytes
JWT_EXPIRATION_MS=28800000

# Generate via: openssl rand -base64 32
AES_256_KEY=CHANGE_ME_base64_32_bytes
HMAC_SHA256_KEY=CHANGE_ME_base64_32_bytes

ADMIN_EMAIL=admin@lankacare.lk
ADMIN_PASSWORD=CHANGE_ME_ADMIN_PASSWORD_StrongP@ss1
ADMIN_FULL_NAME=System Administrator

SEED_DEMO=false
SEED_PASSWORD=CHANGE_ME_DEMO_SEED_PASSWORD_StrongP@ss1

FRONTEND_URL=http://localhost:3000
PORT=8080
PUBLIC_CACHE_TTL_SECONDS=120


================================================================================
FILE: backend/Dockerfile
================================================================================

# Build stage
FROM maven:3.9.9-eclipse-temurin-21 AS build
WORKDIR /app

# Cache dependencies
COPY pom.xml .
RUN mvn dependency:go-offline -B

# Build application
COPY src ./src
RUN mvn clean package -DskipTests -B

# Runtime stage
FROM eclipse-temurin:21-jre-jammy
WORKDIR /app

# Create non-root user
RUN addgroup --system spring && adduser --system --ingroup spring spring
USER spring:spring

COPY --from=build /app/target/*.jar app.jar

ENV PORT=8080
EXPOSE 8080

ENTRYPOINT ["java", "-XX:+UseG1GC", "-XX:MaxRAMPercentage=75.0", "-jar", "app.jar"]


================================================================================
FILE: backend/pom.xml
================================================================================

<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.4.5</version>
        <relativePath/>
    </parent>

    <groupId>com.medichannel</groupId>
    <artifactId>medichannel-api</artifactId>
    <version>0.1.0</version>
    <name>MediChannel API</name>
    <description>Lanka Care Hospital channelling API</description>

    <properties>
        <java.version>21</java.version>
        <jjwt.version>0.12.6</jjwt.version>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-security</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-cache</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-actuator</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-websocket</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-aop</artifactId>
        </dependency>
        <dependency>
            <groupId>com.github.ben-manes.caffeine</groupId>
            <artifactId>caffeine</artifactId>
        </dependency>
        <dependency>
            <groupId>org.postgresql</groupId>
            <artifactId>postgresql</artifactId>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-api</artifactId>
            <version>${jjwt.version}</version>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-impl</artifactId>
            <version>${jjwt.version}</version>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-jackson</artifactId>
            <version>${jjwt.version}</version>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>org.springframework.security</groupId>
            <artifactId>spring-security-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>
</project>


================================================================================
FILE: backend/src/main/java/com/medichannel/bootstrap/DataSeeder.java
================================================================================

package com.medichannel.bootstrap;

import com.medichannel.entity.AppNotification;
import com.medichannel.entity.Appointment;
import com.medichannel.entity.ChannelSession;
import com.medichannel.entity.ChatMessage;
import com.medichannel.entity.Consultation;
import com.medichannel.entity.Doctor;
import com.medichannel.entity.Feedback;
import com.medichannel.entity.Notice;
import com.medichannel.entity.Patient;
import com.medichannel.entity.Room;
import com.medichannel.entity.Specialisation;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.FeedbackStatus;
import com.medichannel.enums.Gender;
import com.medichannel.enums.NotificationType;
import com.medichannel.enums.PaymentMethod;
import com.medichannel.enums.PaymentStatus;
import com.medichannel.enums.Role;
import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;
import com.medichannel.repository.AppNotificationRepository;
import com.medichannel.repository.AppointmentRepository;
import com.medichannel.repository.ChannelSessionRepository;
import com.medichannel.repository.ChatMessageRepository;
import com.medichannel.repository.ConsultationRepository;
import com.medichannel.repository.DoctorRepository;
import com.medichannel.repository.FeedbackRepository;
import com.medichannel.repository.NoticeRepository;
import com.medichannel.repository.PatientRepository;
import com.medichannel.repository.RoomRepository;
import com.medichannel.repository.SpecialisationRepository;
import com.medichannel.repository.UserAccountRepository;
import com.medichannel.security.HmacSha256Hasher;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.LinkedHashMap;
import java.util.Map;

@Component
public class DataSeeder implements ApplicationRunner {

    private static final Map<String, String> SPECIALISATIONS = new LinkedHashMap<>();

    static {
        SPECIALISATIONS.put("Cardiology", "Heart and vascular care");
        SPECIALISATIONS.put("Dermatology", "Skin, hair and nail conditions");
        SPECIALISATIONS.put("ENT", "Ear, nose and throat");
        SPECIALISATIONS.put("General Medicine", "Adult general medical consultations");
        SPECIALISATIONS.put("Gynaecology", "Women's health");
        SPECIALISATIONS.put("Neurology", "Brain and nerve disorders");
        SPECIALISATIONS.put("Orthopaedics", "Bones, joints and sports injuries");
        SPECIALISATIONS.put("Paediatrics", "Child health");
        SPECIALISATIONS.put("Psychiatry", "Mental health consultations");
        SPECIALISATIONS.put("Radiology", "Imaging review clinics");
        SPECIALISATIONS.put("Surgery", "General surgical opinions");
        SPECIALISATIONS.put("Urology", "Urinary and men's health");
        SPECIALISATIONS.put("Ophthalmology", "Eye care");
        SPECIALISATIONS.put("Pulmonology", "Chest and lung clinics");
        SPECIALISATIONS.put("Endocrinology", "Hormone and diabetes care");
    }

    private final UserAccountRepository userAccountRepository;
    private final PatientRepository patientRepository;
    private final SpecialisationRepository specialisationRepository;
    private final DoctorRepository doctorRepository;
    private final RoomRepository roomRepository;
    private final NoticeRepository noticeRepository;
    private final ChannelSessionRepository channelSessionRepository;
    private final AppointmentRepository appointmentRepository;
    private final ConsultationRepository consultationRepository;
    private final ChatMessageRepository chatMessageRepository;
    private final FeedbackRepository feedbackRepository;
    private final AppNotificationRepository appNotificationRepository;
    private final PasswordEncoder passwordEncoder;
    private final HmacSha256Hasher hmacSha256Hasher;
    private final String adminEmail;
    private final String adminPassword;
    private final String adminName;
    private final boolean seedDemo;
    private final String seedPassword;

    public DataSeeder(
            UserAccountRepository userAccountRepository,
            PatientRepository patientRepository,
            SpecialisationRepository specialisationRepository,
            DoctorRepository doctorRepository,
            RoomRepository roomRepository,
            NoticeRepository noticeRepository,
            ChannelSessionRepository channelSessionRepository,
            AppointmentRepository appointmentRepository,
            ConsultationRepository consultationRepository,
            ChatMessageRepository chatMessageRepository,
            FeedbackRepository feedbackRepository,
            AppNotificationRepository appNotificationRepository,
            PasswordEncoder passwordEncoder,
            HmacSha256Hasher hmacSha256Hasher,
            @Value("${medichannel.admin.email}") String adminEmail,
            @Value("${medichannel.admin.password}") String adminPassword,
            @Value("${medichannel.admin.full-name}") String adminName,
            @Value("${medichannel.seed.demo:false}") boolean seedDemo,
            @Value("${medichannel.seed.password:}") String seedPassword
    ) {
        if (seedDemo && (seedPassword == null || seedPassword.trim().isEmpty())) {
            throw new IllegalStateException("medichannel.seed.demo is enabled (SEED_DEMO=true), but SEED_PASSWORD is missing or blank.");
        }
        this.userAccountRepository = userAccountRepository;
        this.patientRepository = patientRepository;
        this.specialisationRepository = specialisationRepository;
        this.doctorRepository = doctorRepository;
        this.roomRepository = roomRepository;
        this.noticeRepository = noticeRepository;
        this.channelSessionRepository = channelSessionRepository;
        this.appointmentRepository = appointmentRepository;
        this.consultationRepository = consultationRepository;
        this.chatMessageRepository = chatMessageRepository;
        this.feedbackRepository = feedbackRepository;
        this.appNotificationRepository = appNotificationRepository;
        this.passwordEncoder = passwordEncoder;
        this.hmacSha256Hasher = hmacSha256Hasher;
        this.adminEmail = adminEmail;
        this.adminPassword = adminPassword;
        this.adminName = adminName;
        this.seedDemo = seedDemo;
        this.seedPassword = seedPassword;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        seedSpecialisations();
        seedRooms();
        UserAccount admin = ensureUser(adminEmail, adminName, adminPassword, Role.ADMIN, false);

        if (seedDemo) {
            seedRichDemoDataset(admin);
        }
    }

    private void seedRichDemoDataset(UserAccount admin) {
        // Idempotency: skip if already seeded
        if (appointmentRepository.count() > 0) {
            return;
        }

        // 1. Manager (mustChangePassword = true for testing change-password flow)
        ensureUser("manager@lankacare.lk", "Nimali Fernando", seedPassword, Role.MANAGER, true);

        // 2. Three Doctors in distinct specialisations
        UserAccount doc1User = ensureUser("doctor.kavindu@lankacare.lk", "Dr. Kavindu Perera", seedPassword, Role.DOCTOR, false);
        Doctor doctor1 = ensureDoctor(
                doc1User,
                "Cardiology",
                "SLMC-44021",
                "MBBS (Colombo), MD (Cardiology)",
                new BigDecimal("3500.00"),
                "Consultant cardiologist at Lanka Care Hospital."
        );

        UserAccount doc2User = ensureUser("doctor.rohini@lankacare.lk", "Dr. Rohini Wickramasinghe", seedPassword, Role.DOCTOR, false);
        Doctor doctor2 = ensureDoctor(
                doc2User,
                "Dermatology",
                "SLMC-31890",
                "MBBS (Peradeniya), MD (Dermatology)",
                new BigDecimal("3000.00"),
                "Consultant dermatologist specialising in clinical and aesthetic dermatology."
        );

        UserAccount doc3User = ensureUser("doctor.asanka@lankacare.lk", "Dr. Asanka Senanayake", seedPassword, Role.DOCTOR, false);
        Doctor doctor3 = ensureDoctor(
                doc3User,
                "Paediatrics",
                "SLMC-52104",
                "MBBS (Ruhuna), DCH, MD (Paediatrics)",
                new BigDecimal("3200.00"),
                "Consultant paediatrician with 12+ years experience in child healthcare."
        );

        // 3. Four Patients (diverse NIC formats: new 12-digit and old 9-digit + V/X)
        UserAccount p1User = ensureUser("patient.amaya@lankacare.lk", "Amaya Silva", seedPassword, Role.CUSTOMER, false);
        Patient patient1 = ensurePatient(p1User, "199512345678", "1995-12-03", Gender.FEMALE, "0771234567", "12 Flower Road, Colombo 07");

        UserAccount p2User = ensureUser("patient.kamal@lankacare.lk", "Kamal Gunaratne", seedPassword, Role.CUSTOMER, false);
        Patient patient2 = ensurePatient(p2User, "851234567V", "1985-05-02", Gender.MALE, "0712345678", "45 Galle Road, Mount Lavinia");

        UserAccount p3User = ensureUser("patient.dilani@lankacare.lk", "Dilani Jayawardena", seedPassword, Role.CUSTOMER, false);
        Patient patient3 = ensurePatient(p3User, "200056789012", "2000-08-14", Gender.FEMALE, "0753456789", "78 Kandy Road, Kiribathgoda");

        UserAccount p4User = ensureUser("patient.saman@lankacare.lk", "Saman Kumara", seedPassword, Role.CUSTOMER, false);
        Patient patient4 = ensurePatient(p4User, "782345678X", "1978-08-21", Gender.MALE, "0764567890", "23 Temple Road, Nugegoda");

        // 4. Rooms
        Room room101 = roomRepository.findByName("Room 101").orElse(null);
        Room room102 = roomRepository.findByName("Room 102").orElse(null);

        // 5. Sessions: Today Morning, Today Evening, Tomorrow Morning, Next Week Cancelled
        LocalDate today = LocalDate.now();

        ChannelSession session1 = new ChannelSession();
        session1.setDoctor(doctor1);
        session1.setRoom(room101);
        session1.setSessionDate(today);
        session1.setStartTime(LocalTime.of(8, 30));
        session1.setEndTime(LocalTime.of(11, 30));
        session1.setSessionType(SessionType.PHYSICAL);
        session1.setMaxPatients(15);
        session1.setMinutesPerPatient(12);
        session1.setFee(doctor1.getConsultationFee());
        session1.setStatus(SessionStatus.IN_PROGRESS);
        session1.setNowServing(3);
        channelSessionRepository.save(session1);

        ChannelSession session2 = new ChannelSession();
        session2.setDoctor(doctor2);
        session2.setRoom(room102);
        session2.setSessionDate(today);
        session2.setStartTime(LocalTime.of(16, 0));
        session2.setEndTime(LocalTime.of(19, 0));
        session2.setSessionType(SessionType.PHYSICAL);
        session2.setMaxPatients(12);
        session2.setMinutesPerPatient(15);
        session2.setFee(doctor2.getConsultationFee());
        session2.setStatus(SessionStatus.OPEN);
        channelSessionRepository.save(session2);

        ChannelSession session3 = new ChannelSession();
        session3.setDoctor(doctor3);
        session3.setRoom(null); // ONLINE session must not have room
        session3.setSessionDate(today.plusDays(1));
        session3.setStartTime(LocalTime.of(9, 0));
        session3.setEndTime(LocalTime.of(12, 0));
        session3.setSessionType(SessionType.ONLINE);
        session3.setMaxPatients(10);
        session3.setMinutesPerPatient(15);
        session3.setFee(doctor3.getConsultationFee());
        session3.setStatus(SessionStatus.SCHEDULED);
        channelSessionRepository.save(session3);

        ChannelSession session4 = new ChannelSession();
        session4.setDoctor(doctor1);
        session4.setRoom(room101);
        session4.setSessionDate(today.plusDays(7));
        session4.setStartTime(LocalTime.of(8, 30));
        session4.setEndTime(LocalTime.of(11, 30));
        session4.setSessionType(SessionType.PHYSICAL);
        session4.setMaxPatients(15);
        session4.setMinutesPerPatient(12);
        session4.setFee(doctor1.getConsultationFee());
        session4.setStatus(SessionStatus.CANCELLED);
        channelSessionRepository.save(session4);

        // 6. Appointments covering all 6 statuses: BOOKED, ARRIVED, IN_CONSULTATION, COMPLETED, NO_SHOW, CANCELLED
        // Appointment 1: COMPLETED (Session 1, Patient 1)
        Appointment apt1 = new Appointment();
        apt1.setSession(session1);
        apt1.setPatient(patient1);
        apt1.setAppointmentNumber(1);
        apt1.setAppointmentType(SessionType.PHYSICAL);
        apt1.setReasonForVisit("Routine cardiac follow-up and ECG review");
        apt1.setStatus(AppointmentStatus.COMPLETED);
        apt1.setPaymentStatus(PaymentStatus.PAID);
        apt1.setPaymentMethod(PaymentMethod.CASH);
        apt1.setEstimatedTime(LocalTime.of(8, 30));
        apt1.setBookingReference("LC-" + today.toString().replace("-", "") + "-001");
        appointmentRepository.save(apt1);

        // Appointment 2: COMPLETED (Session 1, Patient 2)
        Appointment apt2 = new Appointment();
        apt2.setSession(session1);
        apt2.setPatient(patient2);
        apt2.setAppointmentNumber(2);
        apt2.setAppointmentType(SessionType.PHYSICAL);
        apt2.setReasonForVisit("Chest tightness during brisk exercise");
        apt2.setStatus(AppointmentStatus.COMPLETED);
        apt2.setPaymentStatus(PaymentStatus.PAID);
        apt2.setPaymentMethod(PaymentMethod.CARD);
        apt2.setEstimatedTime(LocalTime.of(8, 42));
        apt2.setBookingReference("LC-" + today.toString().replace("-", "") + "-002");
        appointmentRepository.save(apt2);

        // Appointment 3: IN_CONSULTATION (Session 1, Patient 3)
        Appointment apt3 = new Appointment();
        apt3.setSession(session1);
        apt3.setPatient(patient3);
        apt3.setAppointmentNumber(3);
        apt3.setAppointmentType(SessionType.PHYSICAL);
        apt3.setReasonForVisit("Mild palpitations and family history consultation");
        apt3.setStatus(AppointmentStatus.IN_CONSULTATION);
        apt3.setPaymentStatus(PaymentStatus.PAID);
        apt3.setPaymentMethod(PaymentMethod.CARD);
        apt3.setEstimatedTime(LocalTime.of(8, 54));
        apt3.setBookingReference("LC-" + today.toString().replace("-", "") + "-003");
        appointmentRepository.save(apt3);

        // Appointment 4: ARRIVED (Session 1, Patient 4)
        Appointment apt4 = new Appointment();
        apt4.setSession(session1);
        apt4.setPatient(patient4);
        apt4.setAppointmentNumber(4);
        apt4.setAppointmentType(SessionType.PHYSICAL);
        apt4.setReasonForVisit("Hypertension medication dosage check");
        apt4.setStatus(AppointmentStatus.ARRIVED);
        apt4.setPaymentStatus(PaymentStatus.PAID);
        apt4.setPaymentMethod(PaymentMethod.CASH);
        apt4.setEstimatedTime(LocalTime.of(9, 6));
        apt4.setBookingReference("LC-" + today.toString().replace("-", "") + "-004");
        appointmentRepository.save(apt4);

        // Appointment 5: BOOKED (Session 2, Patient 1)
        Appointment apt5 = new Appointment();
        apt5.setSession(session2);
        apt5.setPatient(patient1);
        apt5.setAppointmentNumber(1);
        apt5.setAppointmentType(SessionType.PHYSICAL);
        apt5.setReasonForVisit("Skin allergy and recurring dermatitis");
        apt5.setStatus(AppointmentStatus.BOOKED);
        apt5.setPaymentStatus(PaymentStatus.PENDING);
        apt5.setEstimatedTime(LocalTime.of(16, 0));
        apt5.setBookingReference("LC-" + today.toString().replace("-", "") + "-005");
        appointmentRepository.save(apt5);

        // Appointment 6: NO_SHOW (Session 2, Patient 2)
        Appointment apt6 = new Appointment();
        apt6.setSession(session2);
        apt6.setPatient(patient2);
        apt6.setAppointmentNumber(2);
        apt6.setAppointmentType(SessionType.PHYSICAL);
        apt6.setReasonForVisit("Eczema assessment");
        apt6.setStatus(AppointmentStatus.NO_SHOW);
        apt6.setPaymentStatus(PaymentStatus.PENDING);
        apt6.setEstimatedTime(LocalTime.of(16, 15));
        apt6.setBookingReference("LC-" + today.toString().replace("-", "") + "-006");
        appointmentRepository.save(apt6);

        // Appointment 7: BOOKED ONLINE (Session 3, Patient 3)
        Appointment apt7 = new Appointment();
        apt7.setSession(session3);
        apt7.setPatient(patient3);
        apt7.setAppointmentNumber(1);
        apt7.setAppointmentType(SessionType.ONLINE);
        apt7.setReasonForVisit("Paediatric recurring cough follow-up");
        apt7.setStatus(AppointmentStatus.BOOKED);
        apt7.setPaymentStatus(PaymentStatus.PAID);
        apt7.setPaymentMethod(PaymentMethod.CARD);
        apt7.setEstimatedTime(LocalTime.of(9, 0));
        apt7.setBookingReference("LC-" + today.toString().replace("-", "") + "-007");
        appointmentRepository.save(apt7);

        // Appointment 8: CANCELLED (Session 4, Patient 4)
        Appointment apt8 = new Appointment();
        apt8.setSession(session4);
        apt8.setPatient(patient4);
        apt8.setAppointmentNumber(1);
        apt8.setAppointmentType(SessionType.PHYSICAL);
        apt8.setReasonForVisit("Annual cardiac check-up");
        apt8.setStatus(AppointmentStatus.CANCELLED);
        apt8.setPaymentStatus(PaymentStatus.PAID);
        apt8.setPaymentMethod(PaymentMethod.CARD);
        apt8.setEstimatedTime(LocalTime.of(8, 30));
        apt8.setBookingReference("LC-" + today.toString().replace("-", "") + "-008");
        apt8.setCancelledAt(Instant.now());
        appointmentRepository.save(apt8);

        // 7. Consultation (completed, encrypted diagnosis, advice, and prescription)
        Consultation consultation1 = new Consultation();
        consultation1.setAppointment(apt1);
        consultation1.setDoctor(doctor1);
        consultation1.setDiagnosis("Stage 1 Essential Hypertension with normal sinus rhythm.");
        consultation1.setAdvice("Adopt DASH dietary pattern. Limit dietary sodium to < 2000mg/day. Regular walking 30 mins 5 days/week.");
        consultation1.setPrescription("Tab. Losartan Potassium 50mg - 1 tablet once daily in the morning for 30 days.\nTab. Atorvastatin 10mg - 1 tablet at bedtime for 30 days.");
        consultation1.setReadOnly(true);
        consultation1.setStartedAt(Instant.now().minusSeconds(3600));
        consultation1.setEndedAt(Instant.now().minusSeconds(2400));
        consultationRepository.save(consultation1);

        // 8. Online Consultation & Encrypted Chat Messages (Exercise AES-256-GCM converter)
        Consultation consultationOnline = new Consultation();
        consultationOnline.setAppointment(apt7);
        consultationOnline.setDoctor(doctor3);
        consultationOnline.setDiagnosis("Mild allergic bronchitis under observation.");
        consultationOnline.setAdvice("Maintain adequate hydration. Keep room ventilated.");
        consultationOnline.setPrescription("Syr. Cetirizine 5mg/5ml - 2.5ml once daily at night for 5 days.");
        consultationOnline.setReadOnly(false);
        consultationOnline.setStartedAt(Instant.now().minusSeconds(600));
        consultationRepository.save(consultationOnline);

        ChatMessage chatMsg1 = new ChatMessage();
        chatMsg1.setConsultation(consultationOnline);
        chatMsg1.setSender(p3User);
        chatMsg1.setBody("Good morning Doctor, I have uploaded the child's latest chest auscultation report.");
        chatMessageRepository.save(chatMsg1);

        ChatMessage chatMsg2 = new ChatMessage();
        chatMsg2.setConsultation(consultationOnline);
        chatMsg2.setSender(doc3User);
        chatMsg2.setBody("Good morning. The lungs sound clear; continue the cetirizine as prescribed for 5 days.");
        chatMessageRepository.save(chatMsg2);

        // 9. Feedback (one APPROVED, one PENDING)
        Feedback fb1 = new Feedback();
        fb1.setAppointment(apt1);
        fb1.setPatient(patient1);
        fb1.setDoctor(doctor1);
        fb1.setRating(5);
        fb1.setComment("Dr. Kavindu explained my ECG with exceptional clarity and gave practical lifestyle advice.");
        fb1.setStatus(FeedbackStatus.APPROVED);
        feedbackRepository.save(fb1);

        Feedback fb2 = new Feedback();
        fb2.setAppointment(apt2);
        fb2.setPatient(patient2);
        fb2.setDoctor(doctor1);
        fb2.setRating(4);
        fb2.setComment("Session was punctual and reception process was swift. Very satisfied.");
        fb2.setStatus(FeedbackStatus.PENDING);
        feedbackRepository.save(fb2);

        // 10. Notifications of each of the 5 types
        seedNotification(p1User, NotificationType.CALLED, "Now Calling Appointment #1",
                "Your number has been called for Room 101. Please enter the consultation room.", session1, apt1);

        seedNotification(p4User, NotificationType.THREE_AWAY, "Three Away Notice",
                "You are 3 numbers away from being served. Please be present at Waiting Area A.", session1, apt4);

        seedNotification(p3User, NotificationType.SESSION_DELAYED, "Doctor Delay Notice",
                "Dr. Kavindu Perera's clinic is running approximately 10 minutes delayed.", session1, apt3);

        seedNotification(p4User, NotificationType.SESSION_CANCELLED, "Session Cancellation Notice",
                "Dr. Kavindu Perera's clinic on next week has been cancelled.", session4, apt8);

        seedNotification(p3User, NotificationType.CONSULTATION_STARTED, "Online Consultation Ready",
                "Your doctor has started the consultation session. Tap to join chat.", session3, apt7);

        // 11. Notice
        seedNotice(admin);
    }

    private void seedNotification(
            UserAccount user,
            NotificationType type,
            String title,
            String body,
            ChannelSession session,
            Appointment appointment
    ) {
        AppNotification notification = new AppNotification();
        notification.setUser(user);
        notification.setNotificationType(type);
        notification.setTitle(title);
        notification.setBody(body);
        notification.setRead(false);
        notification.setSession(session);
        notification.setAppointment(appointment);
        appNotificationRepository.save(notification);
    }

    private void seedSpecialisations() {
        SPECIALISATIONS.forEach((name, description) -> {
            if (specialisationRepository.findByNameIgnoreCase(name).isEmpty()) {
                Specialisation specialisation = new Specialisation();
                specialisation.setName(name);
                specialisation.setDescription(description);
                specialisationRepository.save(specialisation);
            }
        });
    }

    private void seedRooms() {
        if (roomRepository.count() > 0) {
            return;
        }
        Map<String, String> rooms = Map.of(
                "Room 101", "Block A, Ground Floor",
                "Room 102", "Block A, Ground Floor",
                "Room 201", "Block B, First Floor",
                "Room 202", "Block B, First Floor",
                "Paediatric Clinic", "Block C, Ground Floor"
        );
        rooms.forEach((name, location) -> {
            Room room = new Room();
            room.setName(name);
            room.setLocation(location);
            roomRepository.save(room);
        });
    }

    private UserAccount ensureUser(String email, String fullName, String rawPassword, Role role, boolean mustChange) {
        String hmac = hmacSha256Hasher.hashEmail(email);
        return userAccountRepository.findByEmailHmac(hmac).orElseGet(() -> {
            UserAccount user = new UserAccount();
            user.setEmail(HmacSha256Hasher.normaliseEmail(email));
            user.setEmailHmac(hmac);
            user.setFullName(fullName);
            user.setPasswordHash(passwordEncoder.encode(rawPassword));
            user.setRole(role);
            user.setMustChangePassword(mustChange);
            return userAccountRepository.save(user);
        });
    }

    private Doctor ensureDoctor(
            UserAccount user,
            String specialisationName,
            String slmcNumber,
            String qualifications,
            BigDecimal fee,
            String bio
    ) {
        return doctorRepository.findAll().stream()
                .filter(d -> d.getSlmcNumber().equals(slmcNumber) || d.getUser().getId().equals(user.getId()))
                .findFirst()
                .orElseGet(() -> {
                    Specialisation specialisation = specialisationRepository.findByNameIgnoreCase(specialisationName)
                            .orElseThrow(() -> new IllegalStateException("Specialisation not found: " + specialisationName));
                    Doctor doctor = new Doctor();
                    doctor.setUser(user);
                    doctor.setSpecialisation(specialisation);
                    doctor.setSlmcNumber(slmcNumber);
                    doctor.setQualifications(qualifications);
                    doctor.setConsultationFee(fee);
                    doctor.setBio(bio);
                    return doctorRepository.save(doctor);
                });
    }

    private Patient ensurePatient(UserAccount user, String nic, String dob, Gender gender, String phone, String address) {
        String nicHmac = hmacSha256Hasher.hashNic(nic);
        return patientRepository.findAll().stream()
                .filter(p -> (p.getNicHmac() != null && p.getNicHmac().equals(nicHmac)) || p.getUser().getId().equals(user.getId()))
                .findFirst()
                .orElseGet(() -> {
                    Patient patient = new Patient();
                    patient.setUser(user);
                    patient.setNic(HmacSha256Hasher.normaliseNic(nic));
                    patient.setNicHmac(nicHmac);
                    patient.setDateOfBirth(dob);
                    patient.setGender(gender);
                    patient.setPhone(phone);
                    patient.setAddress(address);
                    return patientRepository.save(patient);
                });
    }

    private void seedNotice(UserAccount admin) {
        if (!noticeRepository.findByPublishedTrueOrderByPublishedAtDesc().isEmpty()) {
            return;
        }
        Notice notice = new Notice();
        notice.setTitle("Channelling desk hours");
        notice.setBody("The channelling centre is open 7:00–20:00 daily. Please arrive 15 minutes before your number.");
        notice.setPublished(true);
        notice.setPublishedAt(Instant.now());
        notice.setCreatedBy(admin);
        noticeRepository.save(notice);
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/config/CacheConfig.java
================================================================================

package com.medichannel.config;

import com.github.benmanes.caffeine.cache.Caffeine;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cache.caffeine.CaffeineCacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.Duration;

@Configuration
@EnableCaching
public class CacheConfig {

    @Bean
    public CacheManager cacheManager(@Value("${medichannel.cache.public-ttl-seconds}") long ttlSeconds) {
        CaffeineCacheManager manager = new CaffeineCacheManager("publicDoctors", "publicSpecialisations");
        manager.setCaffeine(Caffeine.newBuilder()
                .expireAfterWrite(Duration.ofSeconds(ttlSeconds))
                .maximumSize(500));
        return manager;
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/config/SecurityConfig.java
================================================================================

package com.medichannel.config;

import com.medichannel.security.JwtAuthenticationFilter;
import com.medichannel.security.MedicalPrivacyFilter;
import com.medichannel.security.RestAccessDeniedHandler;
import com.medichannel.security.RestAuthenticationEntryPoint;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableMethodSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;
    private final MedicalPrivacyFilter medicalPrivacyFilter;
    private final RestAuthenticationEntryPoint authenticationEntryPoint;
    private final RestAccessDeniedHandler accessDeniedHandler;
    private final String allowedOrigin;

    public SecurityConfig(
            JwtAuthenticationFilter jwtAuthenticationFilter,
            MedicalPrivacyFilter medicalPrivacyFilter,
            RestAuthenticationEntryPoint authenticationEntryPoint,
            RestAccessDeniedHandler accessDeniedHandler,
            @Value("${medichannel.cors.allowed-origin}") String allowedOrigin
    ) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
        this.medicalPrivacyFilter = medicalPrivacyFilter;
        this.authenticationEntryPoint = authenticationEntryPoint;
        this.accessDeniedHandler = accessDeniedHandler;
        this.allowedOrigin = allowedOrigin;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(AbstractHttpConfigurer::disable)
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .exceptionHandling(ex -> ex
                        .authenticationEntryPoint(authenticationEntryPoint)
                        .accessDeniedHandler(accessDeniedHandler))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                        .requestMatchers(
                                "/api/health",
                                "/actuator/health",
                                "/api/auth/login",
                                "/api/auth/register",
                                "/api/public/**",
                                "/ws/**"
                        ).permitAll()
                        .requestMatchers("/api/admin/**").hasRole("ADMIN")
                        .requestMatchers("/api/manager/**").hasAnyRole("MANAGER", "ADMIN")
                        .requestMatchers("/api/doctor/**").hasRole("DOCTOR")
                        .requestMatchers("/api/patient/**").hasRole("CUSTOMER")
                        .requestMatchers("/api/consultations/**", "/api/chat/**", "/api/clinical/**")
                        .hasAnyRole("CUSTOMER", "DOCTOR")
                        .anyRequest().authenticated())
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class)
                .addFilterAfter(medicalPrivacyFilter, JwtAuthenticationFilter.class);
        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(List.of(allowedOrigin));
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(List.of("Authorization", "Content-Type", "X-Requested-With"));
        configuration.setAllowCredentials(true);
        configuration.setMaxAge(3600L);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/config/WebMvcConfig.java
================================================================================

package com.medichannel.config;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.HandlerInterceptor;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebMvcConfig implements WebMvcConfigurer {

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(new CacheControlInterceptor());
    }

    static class CacheControlInterceptor implements HandlerInterceptor {
        @Override
        public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
            // Default security headers: disable caching for all responses.
            // Public 2xx endpoints explicitly override Cache-Control via ResponseEntity.cacheControl().
            response.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, private");
            response.setHeader("Pragma", "no-cache");
            response.setHeader("X-Content-Type-Options", "nosniff");
            response.setHeader("X-Frame-Options", "DENY");
            return true;
        }
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/config/WebSocketConfig.java
================================================================================

package com.medichannel.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

/**
 * STOMP broker skeleton. Member 4 adds JWT handshake authorization,
 * live queue, slot counters, consultation chat and notifications.
 */
@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    private final String allowedOrigin;

    public WebSocketConfig(@Value("${medichannel.cors.allowed-origin}") String allowedOrigin) {
        this.allowedOrigin = allowedOrigin;
    }

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        registry.addEndpoint("/ws")
                .setAllowedOrigins(allowedOrigin)
                .withSockJS();
    }

    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        registry.enableSimpleBroker("/topic", "/queue");
        registry.setApplicationDestinationPrefixes("/app");
        registry.setUserDestinationPrefix("/user");
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/controller/AppointmentController.java
================================================================================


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


================================================================================
FILE: backend/src/main/java/com/medichannel/controller/AuthController.java
================================================================================

package com.medichannel.controller;

import com.medichannel.dto.auth.AuthResponse;
import com.medichannel.dto.auth.ChangePasswordRequest;
import com.medichannel.dto.auth.LoginRequest;
import com.medichannel.dto.auth.MeResponse;
import com.medichannel.dto.auth.RegisterPatientRequest;
import com.medichannel.security.AuthenticatedUser;
import com.medichannel.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request, HttpServletRequest http) {
        AuthResponse body = authService.login(request, http.getRemoteAddr());
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(body);
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(
            @Valid @RequestBody RegisterPatientRequest request,
            HttpServletRequest http
    ) {
        AuthResponse body = authService.registerPatient(request, http.getRemoteAddr());
        return ResponseEntity.status(HttpStatus.CREATED)
                .cacheControl(CacheControl.noStore())
                .body(body);
    }

    @GetMapping("/me")
    public ResponseEntity<MeResponse> me(@AuthenticationPrincipal AuthenticatedUser principal) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(authService.me(principal.getUser()));
    }

    @PostMapping("/change-password")
    public ResponseEntity<Void> changePassword(
            @Valid @RequestBody ChangePasswordRequest request,
            @AuthenticationPrincipal AuthenticatedUser principal,
            HttpServletRequest http
    ) {
        authService.changePassword(principal.getUser(), request, http.getRemoteAddr());
        return ResponseEntity.noContent()
                .cacheControl(CacheControl.noStore())
                .build();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/controller/ClinicalGuardController.java
================================================================================

package com.medichannel.controller;

import com.medichannel.security.AuthenticatedUser;
import com.medichannel.security.MedicalPrivacyGuard;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * Placeholder clinical endpoints so privacy rules can be verified before
 * Members 2–4 implement consultations and chat.
 */
@RestController
@RequestMapping("/api/clinical")
public class ClinicalGuardController {

    private final MedicalPrivacyGuard medicalPrivacyGuard;

    public ClinicalGuardController(MedicalPrivacyGuard medicalPrivacyGuard) {
        this.medicalPrivacyGuard = medicalPrivacyGuard;
    }

    @GetMapping("/notes")
    public ResponseEntity<Map<String, String>> notes(@AuthenticationPrincipal AuthenticatedUser principal) {
        medicalPrivacyGuard.assertNotStaffClinicalAccess(principal.getUser());
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(Map.of("status", "restricted-to-patient-and-doctor"));
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/controller/ConsultationController.java
================================================================================

package com.medichannel.controller;

import com.medichannel.dto.consultation.ConsultationResponse;
import com.medichannel.dto.consultation.ConsultationUpsertRequest;
import com.medichannel.security.AuthenticatedUser;
import com.medichannel.service.ConsultationService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/consultations")
@PreAuthorize("hasAnyRole('DOCTOR', 'CUSTOMER')")
public class ConsultationController {

    private final ConsultationService consultationService;

    public ConsultationController(ConsultationService consultationService) {
        this.consultationService = consultationService;
    }

    @GetMapping("/appointments/{appointmentId}")
    public ResponseEntity<ConsultationResponse> getByAppointment(
            @PathVariable UUID appointmentId,
            @AuthenticationPrincipal AuthenticatedUser currentUser,
            HttpServletRequest httpRequest
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(consultationService.getByAppointmentId(
                        appointmentId,
                        currentUser.getUser(),
                        extractClientIp(httpRequest)
                ));
    }

    @PutMapping("/appointments/{appointmentId}")
    @PreAuthorize("hasRole('DOCTOR')")
    public ResponseEntity<ConsultationResponse> saveNotes(
            @PathVariable UUID appointmentId,
            @Valid @RequestBody ConsultationUpsertRequest request,
            @AuthenticationPrincipal AuthenticatedUser currentUser
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(consultationService.saveNotes(appointmentId, request, currentUser.getUser()));
    }

    @PostMapping("/appointments/{appointmentId}/end")
    @PreAuthorize("hasRole('DOCTOR')")
    public ResponseEntity<ConsultationResponse> endConsultation(
            @PathVariable UUID appointmentId,
            @Valid @RequestBody(required = false) ConsultationUpsertRequest request,
            @AuthenticationPrincipal AuthenticatedUser currentUser
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(consultationService.endConsultation(appointmentId, request, currentUser.getUser()));
    }

    private String extractClientIp(HttpServletRequest request) {
        String forwarded = request.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) {
            return forwarded.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/controller/DoctorWorkspaceController.java
================================================================================

package com.medichannel.controller;

import com.medichannel.dto.doctor.DoctorSessionDto;
import com.medichannel.dto.doctor.DoctorSessionQueueDto;
import com.medichannel.security.AuthenticatedUser;
import com.medichannel.service.DoctorWorkspaceService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/doctor/sessions")
@PreAuthorize("hasRole('DOCTOR')")
public class DoctorWorkspaceController {

    private final DoctorWorkspaceService doctorWorkspaceService;

    public DoctorWorkspaceController(DoctorWorkspaceService doctorWorkspaceService) {
        this.doctorWorkspaceService = doctorWorkspaceService;
    }

    @GetMapping
    public ResponseEntity<List<DoctorSessionDto>> listMySessions(
            @AuthenticationPrincipal AuthenticatedUser currentUser,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(defaultValue = "false") boolean all
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(doctorWorkspaceService.listMySessions(currentUser.getId(), date, all));
    }

    @GetMapping("/{sessionId}/queue")
    public ResponseEntity<DoctorSessionQueueDto> getSessionQueue(
            @AuthenticationPrincipal AuthenticatedUser currentUser,
            @PathVariable UUID sessionId
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(doctorWorkspaceService.getSessionQueue(currentUser.getId(), sessionId));
    }

    @PostMapping("/{sessionId}/start")
    public ResponseEntity<DoctorSessionQueueDto> startSession(
            @AuthenticationPrincipal AuthenticatedUser currentUser,
            @PathVariable UUID sessionId
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(doctorWorkspaceService.startSession(currentUser.getId(), sessionId));
    }

    @PostMapping("/{sessionId}/call-next")
    public ResponseEntity<DoctorSessionQueueDto> callNextPatient(
            @AuthenticationPrincipal AuthenticatedUser currentUser,
            @PathVariable UUID sessionId
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(doctorWorkspaceService.callNextPatient(currentUser.getId(), sessionId));
    }

    @PostMapping("/{sessionId}/appointments/{appointmentId}/call")
    public ResponseEntity<DoctorSessionQueueDto> callAppointment(
            @AuthenticationPrincipal AuthenticatedUser currentUser,
            @PathVariable UUID sessionId,
            @PathVariable UUID appointmentId
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(doctorWorkspaceService.callAppointment(currentUser.getId(), sessionId, appointmentId));
    }

    @PostMapping("/{sessionId}/appointments/{appointmentId}/complete")
    public ResponseEntity<DoctorSessionQueueDto> markCompleted(
            @AuthenticationPrincipal AuthenticatedUser currentUser,
            @PathVariable UUID sessionId,
            @PathVariable UUID appointmentId
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(doctorWorkspaceService.markCompleted(currentUser.getId(), sessionId, appointmentId));
    }

    @PostMapping("/{sessionId}/appointments/{appointmentId}/no-show")
    public ResponseEntity<DoctorSessionQueueDto> markNoShow(
            @AuthenticationPrincipal AuthenticatedUser currentUser,
            @PathVariable UUID sessionId,
            @PathVariable UUID appointmentId
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(doctorWorkspaceService.markNoShow(currentUser.getId(), sessionId, appointmentId));
    }

    @PostMapping("/{sessionId}/end")
    public ResponseEntity<DoctorSessionQueueDto> endSession(
            @AuthenticationPrincipal AuthenticatedUser currentUser,
            @PathVariable UUID sessionId
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(doctorWorkspaceService.endSession(currentUser.getId(), sessionId));
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/controller/HealthController.java
================================================================================

package com.medichannel.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class HealthController {

    @GetMapping("/api/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP", "service", "medichannel-api"));
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/controller/ManagerCatalogController.java
================================================================================

package com.medichannel.controller;

import com.medichannel.dto.common.PageResponse;
import com.medichannel.dto.manager.DoctorCreateRequest;
import com.medichannel.dto.manager.DoctorResponse;
import com.medichannel.dto.manager.DoctorUpdateRequest;
import com.medichannel.dto.manager.DoctorUserOptionDto;
import com.medichannel.dto.manager.RoomRequest;
import com.medichannel.dto.manager.RoomResponse;
import com.medichannel.dto.manager.SpecialisationRequest;
import com.medichannel.dto.manager.SpecialisationResponse;
import com.medichannel.dto.manager.StatusUpdateRequest;
import com.medichannel.service.ManagerCatalogService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/manager")
@PreAuthorize("hasAnyRole('MANAGER', 'ADMIN')")
public class ManagerCatalogController {

    private final ManagerCatalogService managerCatalogService;

    public ManagerCatalogController(ManagerCatalogService managerCatalogService) {
        this.managerCatalogService = managerCatalogService;
    }

    // ==================== SPECIALISATIONS ====================

    @GetMapping("/specialisations")
    public PageResponse<SpecialisationResponse> listSpecialisations(
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return managerCatalogService.listSpecialisations(search, page, size);
    }

    @GetMapping("/specialisations/active")
    public List<SpecialisationResponse> listActiveSpecialisations() {
        return managerCatalogService.listActiveSpecialisations();
    }

    @PostMapping("/specialisations")
    public ResponseEntity<SpecialisationResponse> createSpecialisation(
            @Valid @RequestBody SpecialisationRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(managerCatalogService.createSpecialisation(request));
    }

    @PutMapping("/specialisations/{id}")
    public SpecialisationResponse updateSpecialisation(
            @PathVariable UUID id,
            @Valid @RequestBody SpecialisationRequest request
    ) {
        return managerCatalogService.updateSpecialisation(id, request);
    }

    @PatchMapping("/specialisations/{id}/status")
    public SpecialisationResponse updateSpecialisationStatus(
            @PathVariable UUID id,
            @Valid @RequestBody StatusUpdateRequest request
    ) {
        return managerCatalogService.updateSpecialisationStatus(id, request.active());
    }

    // ==================== ROOMS ====================

    @GetMapping("/rooms")
    public PageResponse<RoomResponse> listRooms(
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return managerCatalogService.listRooms(search, page, size);
    }

    @GetMapping("/rooms/active")
    public List<RoomResponse> listActiveRooms() {
        return managerCatalogService.listActiveRooms();
    }

    @PostMapping("/rooms")
    public ResponseEntity<RoomResponse> createRoom(@Valid @RequestBody RoomRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(managerCatalogService.createRoom(request));
    }

    @PutMapping("/rooms/{id}")
    public RoomResponse updateRoom(@PathVariable UUID id, @Valid @RequestBody RoomRequest request) {
        return managerCatalogService.updateRoom(id, request);
    }

    @PatchMapping("/rooms/{id}/status")
    public RoomResponse updateRoomStatus(
            @PathVariable UUID id,
            @Valid @RequestBody StatusUpdateRequest request
    ) {
        return managerCatalogService.updateRoomStatus(id, request.active());
    }

    // ==================== DOCTORS ====================

    @GetMapping("/doctors")
    public PageResponse<DoctorResponse> listDoctors(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) UUID specialisationId,
            @RequestParam(required = false) Boolean active,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return managerCatalogService.listDoctors(search, specialisationId, active, page, size);
    }

    @GetMapping("/doctors/available-users")
    public List<DoctorUserOptionDto> listUnassignedDoctorUsers() {
        return managerCatalogService.listUnassignedDoctorUsers();
    }

    @GetMapping("/doctors/{id}")
    public DoctorResponse getDoctor(@PathVariable UUID id) {
        return managerCatalogService.getDoctor(id);
    }

    @PostMapping("/doctors")
    public ResponseEntity<DoctorResponse> createDoctor(@Valid @RequestBody DoctorCreateRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(managerCatalogService.createDoctor(request));
    }

    @PutMapping("/doctors/{id}")
    public DoctorResponse updateDoctor(
            @PathVariable UUID id,
            @Valid @RequestBody DoctorUpdateRequest request
    ) {
        return managerCatalogService.updateDoctor(id, request);
    }

    @PatchMapping("/doctors/{id}/status")
    public DoctorResponse updateDoctorStatus(
            @PathVariable UUID id,
            @Valid @RequestBody StatusUpdateRequest request
    ) {
        return managerCatalogService.updateDoctorStatus(id, request.active());
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/controller/ManagerSessionController.java
================================================================================

package com.medichannel.controller;

import com.medichannel.dto.common.PageResponse;
import com.medichannel.dto.session.SessionCreateRequest;
import com.medichannel.dto.session.SessionDelayRequest;
import com.medichannel.dto.session.SessionResponse;
import com.medichannel.dto.session.SessionStatusUpdateRequest;
import com.medichannel.dto.session.SessionUpdateRequest;
import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;
import com.medichannel.security.AuthenticatedUser;
import com.medichannel.service.ChannelSessionService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.UUID;

@RestController
@RequestMapping("/api/manager/sessions")
@PreAuthorize("hasAnyRole('MANAGER', 'ADMIN')")
public class ManagerSessionController {

    private final ChannelSessionService sessionService;

    public ManagerSessionController(ChannelSessionService sessionService) {
        this.sessionService = sessionService;
    }

    @GetMapping
    public PageResponse<SessionResponse> listSessions(
            @RequestParam(required = false) UUID doctorId,
            @RequestParam(required = false) UUID specialisationId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(required = false) SessionType sessionType,
            @RequestParam(required = false) SessionStatus status,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return sessionService.listManagerSessions(
                doctorId, specialisationId, date, sessionType, status, search, page, size
        );
    }

    @GetMapping("/{id}")
    public SessionResponse getSession(@PathVariable UUID id) {
        return sessionService.getManagerSession(id);
    }

    @PostMapping
    public ResponseEntity<SessionResponse> createSession(@Valid @RequestBody SessionCreateRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(sessionService.createSession(request));
    }

    @PutMapping("/{id}")
    public SessionResponse updateSession(
            @PathVariable UUID id,
            @Valid @RequestBody SessionUpdateRequest request
    ) {
        return sessionService.updateSession(id, request);
    }

    @PatchMapping("/{id}/status")
    public SessionResponse updateStatus(
            @PathVariable UUID id,
            @Valid @RequestBody SessionStatusUpdateRequest request
    ) {
        return sessionService.updateSessionStatus(id, request.status());
    }

    @PatchMapping("/{id}/delay")
    public SessionResponse delaySession(
            @PathVariable UUID id,
            @Valid @RequestBody SessionDelayRequest request
    ) {
        return sessionService.delaySession(id, request);
    }

    @PostMapping("/{id}/cancel")
    public SessionResponse cancelSession(
            @PathVariable UUID id,
            @AuthenticationPrincipal AuthenticatedUser currentUser,
            HttpServletRequest httpRequest
    ) {
        return sessionService.cancelSession(id, currentUser.getUser(), extractClientIp(httpRequest));
    }

    private String extractClientIp(HttpServletRequest request) {
        String forwarded = request.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) {
            return forwarded.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/controller/PublicCatalogController.java
================================================================================

package com.medichannel.controller;

import com.medichannel.dto.catalog.NoticeDto;
import com.medichannel.dto.catalog.PublicDoctorDto;
import com.medichannel.dto.catalog.SpecialisationDto;
import com.medichannel.service.PublicCatalogService;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.Duration;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/public")
public class PublicCatalogController {

    private final PublicCatalogService publicCatalogService;

    public PublicCatalogController(PublicCatalogService publicCatalogService) {
        this.publicCatalogService = publicCatalogService;
    }

    @GetMapping("/specialisations")
    public ResponseEntity<List<SpecialisationDto>> specialisations() {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.maxAge(Duration.ofMinutes(2)).cachePublic())
                .body(publicCatalogService.listSpecialisations());
    }

    @GetMapping("/doctors")
    public ResponseEntity<List<PublicDoctorDto>> doctors(
            @RequestParam(required = false) UUID specialisationId,
            @RequestParam(required = false) String name
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.maxAge(Duration.ofMinutes(2)).cachePublic())
                .body(publicCatalogService.searchDoctors(specialisationId, name));
    }

    @GetMapping("/notices")
    public ResponseEntity<List<NoticeDto>> notices() {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.maxAge(Duration.ofMinutes(2)).cachePublic())
                .body(publicCatalogService.listNotices());
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/controller/PublicSessionController.java
================================================================================

package com.medichannel.controller;

import com.medichannel.dto.session.PublicSessionDto;
import com.medichannel.enums.SessionType;
import com.medichannel.service.ChannelSessionService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/public/sessions")
public class PublicSessionController {

    private final ChannelSessionService sessionService;

    public PublicSessionController(ChannelSessionService sessionService) {
        this.sessionService = sessionService;
    }

    @GetMapping
    public ResponseEntity<List<PublicSessionDto>> searchSessions(
            @RequestParam(required = false) UUID doctorId,
            @RequestParam(required = false) UUID specialisationId,
            @RequestParam(required = false) String doctorName,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(required = false) SessionType sessionType
    ) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(sessionService.searchPublicSessions(doctorId, specialisationId, doctorName, date, sessionType));
    }

    @GetMapping("/{id}")
    public ResponseEntity<PublicSessionDto> getSession(@PathVariable UUID id) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(sessionService.getPublicSession(id));
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/appointment/BookingRequest.java
================================================================================


package com.medichannel.dto.appointment;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public record BookingRequest(

        @NotNull(message = "Session ID is required")
        UUID sessionId,

        @NotBlank(message = "Reason for visit is required")
        @Size(max = 1000, message = "Reason must not exceed 1000 characters")
        String reasonForVisit

) {
}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/appointment/BookingResponse.java
================================================================================


package com.medichannel.dto.appointment;

import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.PaymentStatus;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

public record BookingResponse(
        UUID appointmentId,
        String bookingReference,
        int appointmentNumber,
        String doctorName,
        String specialisation,
        LocalDate sessionDate,
        LocalTime sessionStartTime,
        LocalTime estimatedTime,
        String sessionType,
        BigDecimal consultationFee,
        AppointmentStatus status,
        PaymentStatus paymentStatus
) {
}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/appointment/PatientAppointmentResponse.java
================================================================================


package com.medichannel.dto.appointment;

import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.PaymentStatus;
import com.medichannel.enums.SessionType;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

public record PatientAppointmentResponse(
        UUID appointmentId,
        String bookingReference,
        int appointmentNumber,
        String doctorName,
        String specialisationName,
        LocalDate sessionDate,
        LocalTime startTime,
        LocalTime estimatedTime,
        SessionType sessionType,
        BigDecimal fee,
        String roomName,
        Integer nowServing,
        AppointmentStatus status,
        PaymentStatus paymentStatus
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/auth/AuthResponse.java
================================================================================

package com.medichannel.dto.auth;

import com.medichannel.enums.Role;

import java.util.UUID;

public record AuthResponse(
        String accessToken,
        UUID userId,
        Role role,
        String fullName,
        boolean mustChangePassword
) {
}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/auth/ChangePasswordRequest.java
================================================================================

package com.medichannel.dto.auth;

import com.medichannel.validation.StrongPassword;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ChangePasswordRequest(
        @NotBlank @Size(max = 72) String currentPassword,
        @NotBlank @StrongPassword @Size(max = 72) String newPassword
) {
}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/auth/LoginRequest.java
================================================================================

package com.medichannel.dto.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record LoginRequest(
        @NotBlank @Email String email,
        @NotBlank @Size(max = 72) String password
) {
}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/auth/MeResponse.java
================================================================================

package com.medichannel.dto.auth;

import com.medichannel.enums.Role;

import java.util.UUID;

public record MeResponse(
        UUID userId,
        Role role,
        String fullName,
        String email,
        boolean mustChangePassword
) {
}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/auth/RegisterPatientRequest.java
================================================================================

package com.medichannel.dto.auth;

import com.medichannel.enums.Gender;
import com.medichannel.validation.SriLankanNic;
import com.medichannel.validation.SriLankanPhone;
import com.medichannel.validation.StrongPassword;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record RegisterPatientRequest(
        @NotBlank @Size(max = 120) String fullName,
        @NotBlank @Email String email,
        @SriLankanNic String nic,
        @NotNull @Past LocalDate dateOfBirth,
        @NotNull Gender gender,
        @SriLankanPhone String phone,
        @NotBlank @Size(max = 250) String address,
        @StrongPassword @Size(max = 72) String password
) {
}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/catalog/NoticeDto.java
================================================================================

package com.medichannel.dto.catalog;

import java.time.Instant;
import java.util.UUID;

public record NoticeDto(UUID id, String title, String body, Instant publishedAt) {
}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/catalog/PublicDoctorDto.java
================================================================================

package com.medichannel.dto.catalog;

import java.math.BigDecimal;
import java.util.UUID;

public record PublicDoctorDto(
        UUID id,
        String fullName,
        String specialisation,
        UUID specialisationId,
        String qualifications,
        BigDecimal consultationFee,
        String bio
) {
}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/catalog/SpecialisationDto.java
================================================================================

package com.medichannel.dto.catalog;

import java.util.UUID;

public record SpecialisationDto(UUID id, String name, String description) {
}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/common/ApiError.java
================================================================================

package com.medichannel.dto.common;

import java.time.Instant;
import java.util.List;

public record ApiError(
        Instant timestamp,
        int status,
        String error,
        String message,
        String path,
        List<FieldError> fieldErrors
) {
    public record FieldError(String field, String message) {
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/common/PageResponse.java
================================================================================

package com.medichannel.dto.common;

import org.springframework.data.domain.Page;

import java.util.List;

public record PageResponse<T>(
        List<T> items,
        int page,
        int size,
        long totalElements,
        int totalPages
) {
    public static <T> PageResponse<T> from(Page<T> springPage) {
        return new PageResponse<>(
                springPage.getContent(),
                springPage.getNumber(),
                springPage.getSize(),
                springPage.getTotalElements(),
                springPage.getTotalPages()
        );
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/consultation/ConsultationResponse.java
================================================================================

package com.medichannel.dto.consultation;

import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.SessionType;

import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

public record ConsultationResponse(
        UUID id,
        UUID appointmentId,
        int appointmentNumber,
        String bookingReference,
        AppointmentStatus appointmentStatus,
        SessionType sessionType,
        LocalDate sessionDate,
        LocalTime sessionStartTime,
        String roomName,
        UUID doctorId,
        String doctorName,
        String doctorSlmcNumber,
        String doctorQualifications,
        String specialisationName,
        UUID patientId,
        String patientName,
        String reasonForVisit,
        String diagnosis,
        String advice,
        String prescription,
        boolean readOnly,
        Instant startedAt,
        Instant endedAt,
        Instant updatedAt
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/consultation/ConsultationUpsertRequest.java
================================================================================

package com.medichannel.dto.consultation;

import jakarta.validation.constraints.Size;

public record ConsultationUpsertRequest(
        @Size(max = 4000, message = "Diagnosis summary must be at most 4000 characters")
        String diagnosis,

        @Size(max = 4000, message = "Medical advice must be at most 4000 characters")
        String advice,

        @Size(max = 4000, message = "Prescription must be at most 4000 characters")
        String prescription
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/doctor/DoctorSessionDto.java
================================================================================

package com.medichannel.dto.doctor;

import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

public record DoctorSessionDto(
        UUID id,
        LocalDate sessionDate,
        LocalTime startTime,
        LocalTime endTime,
        SessionType sessionType,
        String roomName,
        String roomLocation,
        int maxPatients,
        int minutesPerPatient,
        BigDecimal fee,
        int delayMinutes,
        SessionStatus status,
        Integer nowServing,
        int totalActiveBookings,
        int arrivedCount,
        int completedCount,
        int noShowCount,
        UUID currentAppointmentId
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/doctor/DoctorSessionQueueDto.java
================================================================================

package com.medichannel.dto.doctor;

import java.util.List;

public record DoctorSessionQueueDto(
        DoctorSessionDto session,
        List<QueueAppointmentDto> queue
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/doctor/QueueAppointmentDto.java
================================================================================

package com.medichannel.dto.doctor;

import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.PaymentStatus;
import com.medichannel.enums.SessionType;

import java.time.LocalTime;
import java.util.UUID;

public record QueueAppointmentDto(
        UUID appointmentId,
        int appointmentNumber,
        String bookingReference,
        UUID patientId,
        String patientName,
        SessionType appointmentType,
        AppointmentStatus status,
        PaymentStatus paymentStatus,
        LocalTime estimatedTime,
        String reasonForVisit,
        boolean hasConsultation,
        boolean consultationReadOnly
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/manager/DoctorCreateRequest.java
================================================================================

package com.medichannel.dto.manager;

import com.medichannel.validation.SlmcNumber;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.util.UUID;

public record DoctorCreateRequest(
        @NotNull(message = "Doctor user account is required")
        UUID userId,

        @NotBlank(message = "Doctor full name is required")
        @Size(max = 120, message = "Full name must be at most 120 characters")
        String fullName,

        @NotNull(message = "Specialisation is required")
        UUID specialisationId,

        @NotBlank(message = "SLMC registration number is required")
        @Size(max = 30, message = "SLMC number must be at most 30 characters")
        @SlmcNumber
        String slmcNumber,

        @NotBlank(message = "Qualifications are required")
        @Size(max = 1000, message = "Qualifications must be at most 1000 characters")
        String qualifications,

        @NotNull(message = "Consultation fee is required")
        @DecimalMin(value = "0.01", message = "Consultation fee must be greater than 0")
        @Digits(integer = 10, fraction = 2, message = "Consultation fee must be a valid LKR amount")
        BigDecimal consultationFee,

        @Size(max = 2000, message = "Bio must be at most 2000 characters")
        String bio
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/manager/DoctorResponse.java
================================================================================

package com.medichannel.dto.manager;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

public record DoctorResponse(
        UUID id,
        UUID userId,
        String fullName,
        String email,
        UUID specialisationId,
        String specialisationName,
        String slmcNumber,
        String qualifications,
        BigDecimal consultationFee,
        String bio,
        boolean active,
        Instant createdAt,
        Instant updatedAt
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/manager/DoctorUpdateRequest.java
================================================================================

package com.medichannel.dto.manager;

import com.medichannel.validation.SlmcNumber;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.util.UUID;

public record DoctorUpdateRequest(
        @NotBlank(message = "Doctor full name is required")
        @Size(max = 120, message = "Full name must be at most 120 characters")
        String fullName,

        @NotNull(message = "Specialisation is required")
        UUID specialisationId,

        @NotBlank(message = "SLMC registration number is required")
        @Size(max = 30, message = "SLMC number must be at most 30 characters")
        @SlmcNumber
        String slmcNumber,

        @NotBlank(message = "Qualifications are required")
        @Size(max = 1000, message = "Qualifications must be at most 1000 characters")
        String qualifications,

        @NotNull(message = "Consultation fee is required")
        @DecimalMin(value = "0.01", message = "Consultation fee must be greater than 0")
        @Digits(integer = 10, fraction = 2, message = "Consultation fee must be a valid LKR amount")
        BigDecimal consultationFee,

        @Size(max = 2000, message = "Bio must be at most 2000 characters")
        String bio
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/manager/DoctorUserOptionDto.java
================================================================================

package com.medichannel.dto.manager;

import java.util.UUID;

public record DoctorUserOptionDto(
        UUID userId,
        String fullName,
        String email
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/manager/RoomRequest.java
================================================================================

package com.medichannel.dto.manager;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RoomRequest(
        @NotBlank(message = "Room name is required")
        @Size(max = 40, message = "Room name must be at most 40 characters")
        String name,

        @Size(max = 120, message = "Location must be at most 120 characters")
        String location
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/manager/RoomResponse.java
================================================================================

package com.medichannel.dto.manager;

import java.time.Instant;
import java.util.UUID;

public record RoomResponse(
        UUID id,
        String name,
        String location,
        boolean active,
        Instant createdAt,
        Instant updatedAt
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/manager/SpecialisationRequest.java
================================================================================

package com.medichannel.dto.manager;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record SpecialisationRequest(
        @NotBlank(message = "Specialisation name is required")
        @Size(max = 80, message = "Specialisation name must be at most 80 characters")
        String name,

        @Size(max = 1000, message = "Description must be at most 1000 characters")
        String description
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/manager/SpecialisationResponse.java
================================================================================

package com.medichannel.dto.manager;

import java.time.Instant;
import java.util.UUID;

public record SpecialisationResponse(
        UUID id,
        String name,
        String description,
        boolean active,
        Instant createdAt,
        Instant updatedAt
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/manager/StatusUpdateRequest.java
================================================================================

package com.medichannel.dto.manager;

import jakarta.validation.constraints.NotNull;

public record StatusUpdateRequest(
        @NotNull(message = "Active status is required")
        Boolean active
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/session/PublicSessionDto.java
================================================================================

package com.medichannel.dto.session;

import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

public record PublicSessionDto(
        UUID id,
        UUID doctorId,
        String doctorName,
        String doctorQualifications,
        UUID specialisationId,
        String specialisationName,
        String roomName,
        String roomLocation,
        LocalDate sessionDate,
        LocalTime startTime,
        LocalTime endTime,
        SessionType sessionType,
        int maxPatients,
        int minutesPerPatient,
        BigDecimal fee,
        int delayMinutes,
        SessionStatus status,
        Integer nowServing,
        int numbersLeft
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/session/SessionCreateRequest.java
================================================================================

package com.medichannel.dto.session;

import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

public record SessionCreateRequest(
        @NotNull(message = "Doctor is required")
        UUID doctorId,

        UUID roomId,

        @NotNull(message = "Session date is required")
        LocalDate sessionDate,

        @NotNull(message = "Start time is required")
        LocalTime startTime,

        @NotNull(message = "End time is required")
        LocalTime endTime,

        @NotNull(message = "Session type is required")
        SessionType sessionType,

        @NotNull(message = "Maximum patients is required")
        @Min(value = 1, message = "Maximum patients must be at least 1")
        @Max(value = 60, message = "Maximum patients must be at most 60")
        Integer maxPatients,

        @NotNull(message = "Minutes per patient is required")
        @Min(value = 5, message = "Minutes per patient must be at least 5")
        @Max(value = 30, message = "Minutes per patient must be at most 30")
        Integer minutesPerPatient,

        @NotNull(message = "Session fee is required")
        @DecimalMin(value = "0.01", message = "Session fee must be greater than 0")
        @Digits(integer = 10, fraction = 2, message = "Session fee must be a valid LKR amount")
        BigDecimal fee,

        SessionStatus status
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/session/SessionDelayRequest.java
================================================================================

package com.medichannel.dto.session;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record SessionDelayRequest(
        @NotNull(message = "Delay minutes is required")
        @Min(value = 0, message = "Delay minutes cannot be negative")
        @Max(value = 360, message = "Delay minutes cannot exceed 360 minutes")
        Integer delayMinutes
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/session/SessionResponse.java
================================================================================

package com.medichannel.dto.session;

import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

public record SessionResponse(
        UUID id,
        UUID doctorId,
        String doctorName,
        String doctorSlmcNumber,
        UUID specialisationId,
        String specialisationName,
        UUID roomId,
        String roomName,
        String roomLocation,
        LocalDate sessionDate,
        LocalTime startTime,
        LocalTime endTime,
        SessionType sessionType,
        int maxPatients,
        int minutesPerPatient,
        BigDecimal fee,
        int delayMinutes,
        SessionStatus status,
        Integer nowServing,
        int bookedCount,
        int numbersLeft,
        Instant createdAt,
        Instant updatedAt
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/session/SessionStatusUpdateRequest.java
================================================================================

package com.medichannel.dto.session;

import com.medichannel.enums.SessionStatus;
import jakarta.validation.constraints.NotNull;

public record SessionStatusUpdateRequest(
        @NotNull(message = "Session status is required")
        SessionStatus status
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/dto/session/SessionUpdateRequest.java
================================================================================

package com.medichannel.dto.session;

import com.medichannel.enums.SessionType;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

public record SessionUpdateRequest(
        @NotNull(message = "Doctor is required")
        UUID doctorId,

        UUID roomId,

        @NotNull(message = "Session date is required")
        LocalDate sessionDate,

        @NotNull(message = "Start time is required")
        LocalTime startTime,

        @NotNull(message = "End time is required")
        LocalTime endTime,

        @NotNull(message = "Session type is required")
        SessionType sessionType,

        @NotNull(message = "Maximum patients is required")
        @Min(value = 1, message = "Maximum patients must be at least 1")
        @Max(value = 60, message = "Maximum patients must be at most 60")
        Integer maxPatients,

        @NotNull(message = "Minutes per patient is required")
        @Min(value = 5, message = "Minutes per patient must be at least 5")
        @Max(value = 30, message = "Minutes per patient must be at most 30")
        Integer minutesPerPatient,

        @NotNull(message = "Session fee is required")
        @DecimalMin(value = "0.01", message = "Session fee must be greater than 0")
        @Digits(integer = 10, fraction = 2, message = "Session fee must be a valid LKR amount")
        BigDecimal fee
) {}


================================================================================
FILE: backend/src/main/java/com/medichannel/entity/AppNotification.java
================================================================================

package com.medichannel.entity;

import com.medichannel.enums.NotificationType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "notifications")
public class AppNotification {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private UserAccount user;

    @Enumerated(EnumType.STRING)
    @Column(name = "notification_type", nullable = false, length = 40)
    private NotificationType notificationType;

    @Column(nullable = false, length = 160)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String body;

    @Column(name = "is_read", nullable = false)
    private boolean read = false;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "session_id")
    private ChannelSession session;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "appointment_id")
    private Appointment appointment;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    public AppNotification() {}

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public UserAccount getUser() { return user; }
    public void setUser(UserAccount user) { this.user = user; }

    public NotificationType getNotificationType() { return notificationType; }
    public void setNotificationType(NotificationType notificationType) { this.notificationType = notificationType; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getBody() { return body; }
    public void setBody(String body) { this.body = body; }

    public boolean isRead() { return read; }
    public void setRead(boolean read) { this.read = read; }

    public ChannelSession getSession() { return session; }
    public void setSession(ChannelSession session) { this.session = session; }

    public Appointment getAppointment() { return appointment; }
    public void setAppointment(Appointment appointment) { this.appointment = appointment; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    @PrePersist
    void onCreate() {
        createdAt = Instant.now();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/entity/Appointment.java
================================================================================

package com.medichannel.entity;

import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.PaymentMethod;
import com.medichannel.enums.PaymentStatus;
import com.medichannel.enums.SessionType;
import com.medichannel.security.AesGcmAttributeConverter;
import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

import java.time.Instant;
import java.time.LocalTime;
import java.util.UUID;

@Entity
@Table(name = "appointments")
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "session_id", nullable = false)
    private ChannelSession session;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    @Column(name = "appointment_number", nullable = false)
    private int appointmentNumber;

    @Enumerated(EnumType.STRING)
    @Column(name = "appointment_type", nullable = false, length = 20)
    private SessionType appointmentType;

    @Convert(converter = AesGcmAttributeConverter.class)
    @Column(name = "reason_encrypted", nullable = false, columnDefinition = "TEXT")
    private String reasonForVisit;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private AppointmentStatus status = AppointmentStatus.BOOKED;

    @Enumerated(EnumType.STRING)
    @Column(name = "payment_status", nullable = false, length = 20)
    private PaymentStatus paymentStatus = PaymentStatus.PENDING;

    @Enumerated(EnumType.STRING)
    @Column(name = "payment_method", length = 20)
    private PaymentMethod paymentMethod;

    @Column(name = "estimated_time", nullable = false)
    private LocalTime estimatedTime;

    @Column(name = "booking_reference", nullable = false, unique = true, length = 20)
    private String bookingReference;

    @Column(name = "cancelled_at")
    private Instant cancelledAt;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public Appointment() {}

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public ChannelSession getSession() { return session; }
    public void setSession(ChannelSession session) { this.session = session; }

    public Patient getPatient() { return patient; }
    public void setPatient(Patient patient) { this.patient = patient; }

    public int getAppointmentNumber() { return appointmentNumber; }
    public void setAppointmentNumber(int appointmentNumber) { this.appointmentNumber = appointmentNumber; }

    public SessionType getAppointmentType() { return appointmentType; }
    public void setAppointmentType(SessionType appointmentType) { this.appointmentType = appointmentType; }

    public String getReasonForVisit() { return reasonForVisit; }
    public void setReasonForVisit(String reasonForVisit) { this.reasonForVisit = reasonForVisit; }

    public AppointmentStatus getStatus() { return status; }
    public void setStatus(AppointmentStatus status) { this.status = status; }

    public PaymentStatus getPaymentStatus() { return paymentStatus; }
    public void setPaymentStatus(PaymentStatus paymentStatus) { this.paymentStatus = paymentStatus; }

    public PaymentMethod getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(PaymentMethod paymentMethod) { this.paymentMethod = paymentMethod; }

    public LocalTime getEstimatedTime() { return estimatedTime; }
    public void setEstimatedTime(LocalTime estimatedTime) { this.estimatedTime = estimatedTime; }

    public String getBookingReference() { return bookingReference; }
    public void setBookingReference(String bookingReference) { this.bookingReference = bookingReference; }

    public Instant getCancelledAt() { return cancelledAt; }
    public void setCancelledAt(Instant cancelledAt) { this.cancelledAt = cancelledAt; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/entity/AuditLog.java
================================================================================

package com.medichannel.entity;

import com.medichannel.enums.AuditAction;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import org.hibernate.annotations.Immutable;

import java.time.Instant;
import java.util.UUID;

/**
 * Immutable operational audit log.
 * Enforces append-only storage at the entity level via @Immutable and updatable=false.
 */
@Entity
@Table(name = "audit_logs")
@Immutable
public class AuditLog {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(updatable = false)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", updatable = false)
    private UserAccount user;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 80, updatable = false)
    private AuditAction action;

    @Column(name = "entity_type", nullable = false, length = 40, updatable = false)
    private String entityType;

    @Column(name = "entity_id", updatable = false)
    private UUID entityId;

    @Column(name = "ip_address", length = 64, updatable = false)
    private String ipAddress;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    public AuditLog() {}

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public UserAccount getUser() { return user; }
    public void setUser(UserAccount user) { this.user = user; }

    public AuditAction getAction() { return action; }
    public void setAction(AuditAction action) { this.action = action; }

    public String getEntityType() { return entityType; }
    public void setEntityType(String entityType) { this.entityType = entityType; }

    public UUID getEntityId() { return entityId; }
    public void setEntityId(UUID entityId) { this.entityId = entityId; }

    public String getIpAddress() { return ipAddress; }
    public void setIpAddress(String ipAddress) { this.ipAddress = ipAddress; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    @PrePersist
    void onCreate() {
        createdAt = Instant.now();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/entity/ChannelSession.java
================================================================================

package com.medichannel.entity;

import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

@Entity
@Table(name = "sessions")
public class ChannelSession {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "doctor_id", nullable = false)
    private Doctor doctor;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "room_id")
    private Room room;

    @Column(name = "session_date", nullable = false)
    private LocalDate sessionDate;

    @Column(name = "start_time", nullable = false)
    private LocalTime startTime;

    @Column(name = "end_time", nullable = false)
    private LocalTime endTime;

    @Enumerated(EnumType.STRING)
    @Column(name = "session_type", nullable = false, length = 20)
    private SessionType sessionType;

    @Column(name = "max_patients", nullable = false)
    private int maxPatients;

    @Column(name = "minutes_per_patient", nullable = false)
    private int minutesPerPatient;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal fee;

    @Column(name = "delay_minutes", nullable = false)
    private int delayMinutes = 0;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private SessionStatus status = SessionStatus.SCHEDULED;

    @Column(name = "now_serving")
    private Integer nowServing;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public ChannelSession() {}

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public Doctor getDoctor() { return doctor; }
    public void setDoctor(Doctor doctor) { this.doctor = doctor; }

    public Room getRoom() { return room; }
    public void setRoom(Room room) { this.room = room; }

    public LocalDate getSessionDate() { return sessionDate; }
    public void setSessionDate(LocalDate sessionDate) { this.sessionDate = sessionDate; }

    public LocalTime getStartTime() { return startTime; }
    public void setStartTime(LocalTime startTime) { this.startTime = startTime; }

    public LocalTime getEndTime() { return endTime; }
    public void setEndTime(LocalTime endTime) { this.endTime = endTime; }

    public SessionType getSessionType() { return sessionType; }
    public void setSessionType(SessionType sessionType) { this.sessionType = sessionType; }

    public int getMaxPatients() { return maxPatients; }
    public void setMaxPatients(int maxPatients) { this.maxPatients = maxPatients; }

    public int getMinutesPerPatient() { return minutesPerPatient; }
    public void setMinutesPerPatient(int minutesPerPatient) { this.minutesPerPatient = minutesPerPatient; }

    public BigDecimal getFee() { return fee; }
    public void setFee(BigDecimal fee) { this.fee = fee; }

    public int getDelayMinutes() { return delayMinutes; }
    public void setDelayMinutes(int delayMinutes) { this.delayMinutes = delayMinutes; }

    public SessionStatus getStatus() { return status; }
    public void setStatus(SessionStatus status) { this.status = status; }

    public Integer getNowServing() { return nowServing; }
    public void setNowServing(Integer nowServing) { this.nowServing = nowServing; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/entity/ChatMessage.java
================================================================================

package com.medichannel.entity;

import com.medichannel.security.AesGcmAttributeConverter;
import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "chat_messages")
public class ChatMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "consultation_id", nullable = false)
    private Consultation consultation;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "sender_user_id", nullable = false)
    private UserAccount sender;

    @Convert(converter = AesGcmAttributeConverter.class)
    @Column(name = "body_encrypted", nullable = false, columnDefinition = "TEXT")
    private String body;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    public ChatMessage() {}

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public Consultation getConsultation() { return consultation; }
    public void setConsultation(Consultation consultation) { this.consultation = consultation; }

    public UserAccount getSender() { return sender; }
    public void setSender(UserAccount sender) { this.sender = sender; }

    public String getBody() { return body; }
    public void setBody(String body) { this.body = body; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    @PrePersist
    void onCreate() {
        createdAt = Instant.now();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/entity/Consultation.java
================================================================================

package com.medichannel.entity;

import com.medichannel.security.AesGcmAttributeConverter;
import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "consultations")
public class Consultation {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "appointment_id", nullable = false, unique = true)
    private Appointment appointment;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "doctor_id", nullable = false)
    private Doctor doctor;

    @Convert(converter = AesGcmAttributeConverter.class)
    @Column(name = "diagnosis_encrypted", columnDefinition = "TEXT")
    private String diagnosis;

    @Convert(converter = AesGcmAttributeConverter.class)
    @Column(name = "advice_encrypted", columnDefinition = "TEXT")
    private String advice;

    @Convert(converter = AesGcmAttributeConverter.class)
    @Column(name = "prescription_encrypted", columnDefinition = "TEXT")
    private String prescription;

    @Column(name = "is_read_only", nullable = false)
    private boolean readOnly = false;

    @Column(name = "started_at", nullable = false)
    private Instant startedAt;

    @Column(name = "ended_at")
    private Instant endedAt;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public Consultation() {}

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public Appointment getAppointment() { return appointment; }
    public void setAppointment(Appointment appointment) { this.appointment = appointment; }

    public Doctor getDoctor() { return doctor; }
    public void setDoctor(Doctor doctor) { this.doctor = doctor; }

    public String getDiagnosis() { return diagnosis; }
    public void setDiagnosis(String diagnosis) { this.diagnosis = diagnosis; }

    public String getAdvice() { return advice; }
    public void setAdvice(String advice) { this.advice = advice; }

    public String getPrescription() { return prescription; }
    public void setPrescription(String prescription) { this.prescription = prescription; }

    public boolean isReadOnly() { return readOnly; }
    public void setReadOnly(boolean readOnly) { this.readOnly = readOnly; }

    public Instant getStartedAt() { return startedAt; }
    public void setStartedAt(Instant startedAt) { this.startedAt = startedAt; }

    public Instant getEndedAt() { return endedAt; }
    public void setEndedAt(Instant endedAt) { this.endedAt = endedAt; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;
        if (startedAt == null) {
            startedAt = now;
        }
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/entity/Doctor.java
================================================================================

package com.medichannel.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "doctors")
public class Doctor {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private UserAccount user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "specialisation_id", nullable = false)
    private Specialisation specialisation;

    @Column(name = "slmc_number", nullable = false, unique = true, length = 30)
    private String slmcNumber;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String qualifications;

    @Column(name = "consultation_fee", nullable = false, precision = 12, scale = 2)
    private BigDecimal consultationFee;

    @Column(columnDefinition = "TEXT")
    private String bio;

    @Column(name = "is_active", nullable = false)
    private boolean active = true;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public Doctor() {}

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public UserAccount getUser() { return user; }
    public void setUser(UserAccount user) { this.user = user; }

    public Specialisation getSpecialisation() { return specialisation; }
    public void setSpecialisation(Specialisation specialisation) { this.specialisation = specialisation; }

    public String getSlmcNumber() { return slmcNumber; }
    public void setSlmcNumber(String slmcNumber) { this.slmcNumber = slmcNumber; }

    public String getQualifications() { return qualifications; }
    public void setQualifications(String qualifications) { this.qualifications = qualifications; }

    public BigDecimal getConsultationFee() { return consultationFee; }
    public void setConsultationFee(BigDecimal consultationFee) { this.consultationFee = consultationFee; }

    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }

    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/entity/Feedback.java
================================================================================

package com.medichannel.entity;

import com.medichannel.enums.FeedbackStatus;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "feedback")
public class Feedback {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "appointment_id", nullable = false, unique = true)
    private Appointment appointment;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "doctor_id", nullable = false)
    private Doctor doctor;

    @Column(nullable = false)
    private int rating;

    @Column(columnDefinition = "TEXT")
    private String comment;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private FeedbackStatus status = FeedbackStatus.PENDING;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public Feedback() {}

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public Appointment getAppointment() { return appointment; }
    public void setAppointment(Appointment appointment) { this.appointment = appointment; }

    public Patient getPatient() { return patient; }
    public void setPatient(Patient patient) { this.patient = patient; }

    public Doctor getDoctor() { return doctor; }
    public void setDoctor(Doctor doctor) { this.doctor = doctor; }

    public int getRating() { return rating; }
    public void setRating(int rating) { this.rating = rating; }

    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }

    public FeedbackStatus getStatus() { return status; }
    public void setStatus(FeedbackStatus status) { this.status = status; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/entity/Notice.java
================================================================================

package com.medichannel.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "notices")
public class Notice {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, length = 160)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String body;

    @Column(name = "is_published", nullable = false)
    private boolean published = false;

    @Column(name = "published_at")
    private Instant publishedAt;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "created_by", nullable = false)
    private UserAccount createdBy;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public Notice() {}

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getBody() { return body; }
    public void setBody(String body) { this.body = body; }

    public boolean isPublished() { return published; }
    public void setPublished(boolean published) { this.published = published; }

    public Instant getPublishedAt() { return publishedAt; }
    public void setPublishedAt(Instant publishedAt) { this.publishedAt = publishedAt; }

    public UserAccount getCreatedBy() { return createdBy; }
    public void setCreatedBy(UserAccount createdBy) { this.createdBy = createdBy; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/entity/Patient.java
================================================================================

package com.medichannel.entity;

import com.medichannel.enums.Gender;
import com.medichannel.security.AesGcmAttributeConverter;
import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "patients")
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private UserAccount user;

    @Convert(converter = AesGcmAttributeConverter.class)
    @Column(name = "nic_encrypted", nullable = false)
    private String nic;

    @Column(name = "nic_hmac", nullable = false, unique = true, length = 64)
    private String nicHmac;

    @Convert(converter = AesGcmAttributeConverter.class)
    @Column(name = "date_of_birth_encrypted", nullable = false)
    private String dateOfBirth;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Gender gender;

    @Convert(converter = AesGcmAttributeConverter.class)
    @Column(name = "phone_encrypted", nullable = false)
    private String phone;

    @Convert(converter = AesGcmAttributeConverter.class)
    @Column(name = "address_encrypted", nullable = false)
    private String address;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public Patient() {}

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public UserAccount getUser() { return user; }
    public void setUser(UserAccount user) { this.user = user; }

    public String getNic() { return nic; }
    public void setNic(String nic) { this.nic = nic; }

    public String getNicHmac() { return nicHmac; }
    public void setNicHmac(String nicHmac) { this.nicHmac = nicHmac; }

    public String getDateOfBirth() { return dateOfBirth; }
    public void setDateOfBirth(String dateOfBirth) { this.dateOfBirth = dateOfBirth; }

    public Gender getGender() { return gender; }
    public void setGender(Gender gender) { this.gender = gender; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/entity/Room.java
================================================================================

package com.medichannel.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "rooms")
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, unique = true, length = 40)
    private String name;

    @Column(length = 120)
    private String location;

    @Column(name = "is_active", nullable = false)
    private boolean active = true;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public Room() {}

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/entity/Specialisation.java
================================================================================

package com.medichannel.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "specialisations")
public class Specialisation {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, unique = true, length = 80)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "is_active", nullable = false)
    private boolean active = true;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public Specialisation() {}

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/entity/UserAccount.java
================================================================================

package com.medichannel.entity;

import com.medichannel.enums.Role;
import com.medichannel.security.AesGcmAttributeConverter;
import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "users")
public class UserAccount {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Convert(converter = AesGcmAttributeConverter.class)
    @Column(name = "email_encrypted", nullable = false)
    private String email;

    @Column(name = "email_hmac", nullable = false, unique = true, length = 64)
    private String emailHmac;

    @Column(name = "password_hash", nullable = false, length = 100)
    private String passwordHash;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Role role;

    @Convert(converter = AesGcmAttributeConverter.class)
    @Column(name = "full_name_encrypted", nullable = false)
    private String fullName;

    @Column(name = "is_active", nullable = false)
    private boolean active = true;

    @Column(name = "must_change_password", nullable = false)
    private boolean mustChangePassword = false;

    @Column(name = "failed_login_attempts", nullable = false)
    private int failedLoginAttempts = 0;

    @Column(name = "locked_until")
    private Instant lockedUntil;

    @Column(name = "last_login_at")
    private Instant lastLoginAt;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public UserAccount() {}

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getEmailHmac() { return emailHmac; }
    public void setEmailHmac(String emailHmac) { this.emailHmac = emailHmac; }

    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }

    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }

    public boolean isMustChangePassword() { return mustChangePassword; }
    public void setMustChangePassword(boolean mustChangePassword) { this.mustChangePassword = mustChangePassword; }

    public int getFailedLoginAttempts() { return failedLoginAttempts; }
    public void setFailedLoginAttempts(int failedLoginAttempts) { this.failedLoginAttempts = failedLoginAttempts; }

    public Instant getLockedUntil() { return lockedUntil; }
    public void setLockedUntil(Instant lockedUntil) { this.lockedUntil = lockedUntil; }

    public Instant getLastLoginAt() { return lastLoginAt; }
    public void setLastLoginAt(Instant lastLoginAt) { this.lastLoginAt = lastLoginAt; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }

    public boolean isLocked(Instant now) {
        return lockedUntil != null && lockedUntil.isAfter(now);
    }

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/enums/AppointmentStatus.java
================================================================================

package com.medichannel.enums;

public enum AppointmentStatus {
    BOOKED,
    ARRIVED,
    IN_CONSULTATION,
    COMPLETED,
    NO_SHOW,
    CANCELLED
}


================================================================================
FILE: backend/src/main/java/com/medichannel/enums/AuditAction.java
================================================================================

package com.medichannel.enums;

public enum AuditAction {
    LOGIN_SUCCESS,
    LOGIN_FAILURE,
    ACCOUNT_LOCKED,
    ACCOUNT_CREATED,
    ACCOUNT_UPDATED,
    SESSION_CANCELLED,
    CLINICAL_RECORD_OPENED,
    PASSWORD_CHANGED
}


================================================================================
FILE: backend/src/main/java/com/medichannel/enums/FeedbackStatus.java
================================================================================

package com.medichannel.enums;

public enum FeedbackStatus {
    PENDING,
    APPROVED,
    HIDDEN,
    DELETED
}


================================================================================
FILE: backend/src/main/java/com/medichannel/enums/Gender.java
================================================================================

package com.medichannel.enums;

public enum Gender {
    MALE,
    FEMALE,
    OTHER
}


================================================================================
FILE: backend/src/main/java/com/medichannel/enums/NotificationType.java
================================================================================

package com.medichannel.enums;

public enum NotificationType {
    CALLED,
    THREE_AWAY,
    SESSION_DELAYED,
    SESSION_CANCELLED,
    CONSULTATION_STARTED
}


================================================================================
FILE: backend/src/main/java/com/medichannel/enums/PaymentMethod.java
================================================================================

package com.medichannel.enums;

public enum PaymentMethod {
    CASH,
    CARD
}


================================================================================
FILE: backend/src/main/java/com/medichannel/enums/PaymentStatus.java
================================================================================

package com.medichannel.enums;

public enum PaymentStatus {
    PENDING,
    PAID
}


================================================================================
FILE: backend/src/main/java/com/medichannel/enums/Role.java
================================================================================

package com.medichannel.enums;

public enum Role {
    CUSTOMER,
    DOCTOR,
    MANAGER,
    ADMIN
}


================================================================================
FILE: backend/src/main/java/com/medichannel/enums/SessionStatus.java
================================================================================

package com.medichannel.enums;

public enum SessionStatus {
    SCHEDULED,
    OPEN,
    IN_PROGRESS,
    COMPLETED,
    CANCELLED
}


================================================================================
FILE: backend/src/main/java/com/medichannel/enums/SessionType.java
================================================================================

package com.medichannel.enums;

public enum SessionType {
    PHYSICAL,
    ONLINE
}


================================================================================
FILE: backend/src/main/java/com/medichannel/event/QueueUpdatedEvent.java
================================================================================

package com.medichannel.event;

import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;

import java.util.UUID;

public record QueueUpdatedEvent(
        UUID sessionId,
        ActionType actionType,
        SessionStatus sessionStatus,
        SessionType sessionType,
        Integer nowServing,
        UUID appointmentId,
        AppointmentStatus appointmentStatus,
        UUID calledPatientUserId,
        UUID threeAwayPatientUserId
) {
    public enum ActionType {
        SESSION_STARTED,
        PATIENT_CALLED,
        PATIENT_COMPLETED,
        PATIENT_NO_SHOW,
        SESSION_ENDED
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/event/SessionChangedEvent.java
================================================================================

package com.medichannel.event;

import com.medichannel.enums.SessionStatus;

import java.util.List;
import java.util.UUID;

public record SessionChangedEvent(
        UUID sessionId,
        ChangeType changeType,
        SessionStatus status,
        int delayMinutes,
        int numbersLeft,
        List<UUID> affectedPatientUserIds
) {
    public enum ChangeType {
        CREATED,
        UPDATED,
        DELAYED,
        CANCELLED,
        STATUS_CHANGED
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/exception/ApiException.java
================================================================================

package com.medichannel.exception;

import org.springframework.http.HttpStatus;

public class ApiException extends RuntimeException {

    private final HttpStatus status;

    public ApiException(HttpStatus status, String message) {
        super(message);
        this.status = status;
    }

    public HttpStatus getStatus() {
        return status;
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/exception/GlobalExceptionHandler.java
================================================================================

package com.medichannel.exception;

import com.medichannel.dto.common.ApiError;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.ConstraintViolationException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.CannotAcquireLockException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.dao.PessimisticLockingFailureException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.orm.ObjectOptimisticLockingFailureException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.HttpMediaTypeNotSupportedException;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.servlet.NoHandlerFoundException;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.time.Instant;
import java.util.List;

@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger logger = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    @ExceptionHandler(ApiException.class)
    public ResponseEntity<ApiError> handleApi(ApiException ex, HttpServletRequest request) {
        return build(ex.getStatus(), ex.getMessage(), request, List.of());
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiError> handleValidation(MethodArgumentNotValidException ex, HttpServletRequest request) {
        List<ApiError.FieldError> fields = ex.getBindingResult().getFieldErrors().stream()
                .map(error -> new ApiError.FieldError(error.getField(), error.getDefaultMessage()))
                .toList();
        return build(HttpStatus.BAD_REQUEST, "Validation failed", request, fields);
    }

    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ApiError> handleConstraint(ConstraintViolationException ex, HttpServletRequest request) {
        return build(HttpStatus.BAD_REQUEST, "Validation failed", request, List.of());
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ApiError> handleNotReadable(HttpMessageNotReadableException ex, HttpServletRequest request) {
        return build(HttpStatus.BAD_REQUEST, "Malformed request body", request, List.of());
    }

    @ExceptionHandler({MethodArgumentTypeMismatchException.class, MissingServletRequestParameterException.class})
    public ResponseEntity<ApiError> handleParamMismatch(Exception ex, HttpServletRequest request) {
        return build(HttpStatus.BAD_REQUEST, "Invalid request parameter", request, List.of());
    }

    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    public ResponseEntity<ApiError> handleMethodNotSupported(HttpRequestMethodNotSupportedException ex, HttpServletRequest request) {
        return build(HttpStatus.METHOD_NOT_ALLOWED, "Method not allowed", request, List.of());
    }

    @ExceptionHandler(HttpMediaTypeNotSupportedException.class)
    public ResponseEntity<ApiError> handleMediaTypeNotSupported(HttpMediaTypeNotSupportedException ex, HttpServletRequest request) {
        return build(HttpStatus.UNSUPPORTED_MEDIA_TYPE, "Unsupported media type", request, List.of());
    }

    @ExceptionHandler({NoResourceFoundException.class, NoHandlerFoundException.class})
    public ResponseEntity<ApiError> handleNotFound(Exception ex, HttpServletRequest request) {
        return build(HttpStatus.NOT_FOUND, "Resource not found", request, List.of());
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<ApiError> handleDataIntegrity(DataIntegrityViolationException ex, HttpServletRequest request) {
        // Do not leak database constraint details or table names to the client
        return build(HttpStatus.CONFLICT, "The request conflicts with existing data", request, List.of());
    }

    @ExceptionHandler({
            ObjectOptimisticLockingFailureException.class,
            PessimisticLockingFailureException.class,
            CannotAcquireLockException.class
    })
    public ResponseEntity<ApiError> handleLockFailure(Exception ex, HttpServletRequest request) {
        return build(HttpStatus.CONFLICT, "Please retry", request, List.of());
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<ApiError> handleDenied(AccessDeniedException ex, HttpServletRequest request) {
        return build(HttpStatus.FORBIDDEN, "You do not have permission to access this resource", request, List.of());
    }

    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<ApiError> handleAuth(AuthenticationException ex, HttpServletRequest request) {
        return build(HttpStatus.UNAUTHORIZED, "Authentication required", request, List.of());
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiError> handleUnknown(Exception ex, HttpServletRequest request) {
        // Log only the exception class name and URI without leaking request body or user PII
        logger.error("Unhandled exception [{}] on path [{}]: {}", ex.getClass().getSimpleName(), request.getRequestURI(), ex.getMessage());
        return build(HttpStatus.INTERNAL_SERVER_ERROR, "An unexpected error occurred", request, List.of());
    }

    private ResponseEntity<ApiError> build(
            HttpStatus status,
            String message,
            HttpServletRequest request,
            List<ApiError.FieldError> fieldErrors
    ) {
        ApiError body = new ApiError(
                Instant.now(),
                status.value(),
                status.getReasonPhrase(),
                message,
                request.getRequestURI(),
                fieldErrors.isEmpty() ? null : fieldErrors
        );
        return ResponseEntity.status(status).body(body);
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/MediChannelApplication.java
================================================================================

package com.medichannel;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.security.servlet.UserDetailsServiceAutoConfiguration;

@SpringBootApplication(exclude = {UserDetailsServiceAutoConfiguration.class})
public class MediChannelApplication {

    public static void main(String[] args) {
        SpringApplication.run(MediChannelApplication.class, args);
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/repository/AppNotificationRepository.java
================================================================================

package com.medichannel.repository;

import com.medichannel.entity.AppNotification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface AppNotificationRepository extends JpaRepository<AppNotification, UUID> {
}


================================================================================
FILE: backend/src/main/java/com/medichannel/repository/AppointmentRepository.java
================================================================================

package com.medichannel.repository;

import com.medichannel.entity.Appointment;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.Lock;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface AppointmentRepository extends JpaRepository<Appointment, UUID> {

        @Query("select coalesce(max(a.appointmentNumber), 0) from Appointment a where a.session.id = :sessionId")
        int findMaxNumberBySessionId(@Param("sessionId") UUID sessionId);

        @Query("""
                        select count(a) from Appointment a
                        where a.session.id = :sessionId
                          and a.status <> com.medichannel.enums.AppointmentStatus.CANCELLED
                        """)
        long countActiveBySessionId(@Param("sessionId") UUID sessionId);

        List<Appointment> findBySessionIdOrderByAppointmentNumberAsc(UUID sessionId);

        @EntityGraph(attributePaths = { "patient", "patient.user" })
        @Query("SELECT a FROM Appointment a WHERE a.session.id = :sessionId ORDER BY a.appointmentNumber ASC")
        List<Appointment> findQueueBySessionId(@Param("sessionId") UUID sessionId);

        @EntityGraph(attributePaths = {
                        "patient",
                        "patient.user",
                        "session",
                        "session.doctor",
                        "session.doctor.user",
                        "session.doctor.specialisation",
                        "session.room"
        })
        Optional<Appointment> findWithDetailsById(UUID id);

        @EntityGraph(attributePaths = {
                        "patient",
                        "patient.user",
                        "session",
                        "session.doctor",
                        "session.doctor.user",
                        "session.doctor.specialisation",
                        "session.room"
        })
        @Query("""
                        SELECT a FROM Appointment a
                        WHERE a.patient.user.id = :userId
                        ORDER BY a.session.sessionDate DESC,
                                 a.session.startTime DESC
                        """)
        List<Appointment> findMyAppointments(
                        @Param("userId") UUID userId);

        @Lock(LockModeType.PESSIMISTIC_WRITE)
        @Query("SELECT a FROM Appointment a WHERE a.id = :id")
        Optional<Appointment> findByIdForUpdate(
                        @Param("id") UUID id);

}


================================================================================
FILE: backend/src/main/java/com/medichannel/repository/AuditLogRepository.java
================================================================================

package com.medichannel.repository;

import com.medichannel.entity.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface AuditLogRepository extends JpaRepository<AuditLog, UUID> {
}


================================================================================
FILE: backend/src/main/java/com/medichannel/repository/ChannelSessionRepository.java
================================================================================

package com.medichannel.repository;

import com.medichannel.entity.ChannelSession;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ChannelSessionRepository extends JpaRepository<ChannelSession, UUID> {

    /**
     * Used by Member 3 (Booking) to serialize concurrent bookings and enforce BR-03 (max_patients cap) under row-level lock.
     */
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select s from ChannelSession s where s.id = :id")
    Optional<ChannelSession> findByIdForUpdate(@Param("id") UUID id);

    @EntityGraph(attributePaths = {"doctor", "doctor.user", "doctor.specialisation", "room"})
    Optional<ChannelSession> findWithDetailsById(UUID id);

    @EntityGraph(attributePaths = {"doctor", "doctor.user", "doctor.specialisation", "room"})
    List<ChannelSession> findAllByOrderBySessionDateDescStartTimeAsc();

    @EntityGraph(attributePaths = {"doctor", "doctor.user", "doctor.specialisation", "room"})
    List<ChannelSession> findBySessionDateGreaterThanEqualOrderBySessionDateAscStartTimeAsc(LocalDate fromDate);

    @EntityGraph(attributePaths = {"doctor", "doctor.user", "doctor.specialisation", "room"})
    List<ChannelSession> findByDoctorIdOrderBySessionDateDescStartTimeAsc(UUID doctorId);

    @EntityGraph(attributePaths = {"doctor", "doctor.user", "doctor.specialisation", "room"})
    List<ChannelSession> findByDoctorIdAndSessionDateOrderByStartTimeAsc(UUID doctorId, LocalDate sessionDate);

    /**
     * BR-02: Checks whether the doctor already has a non-cancelled overlapping session on the same date.
     * Back-to-back sessions (end == next start) are allowed.
     */
    @Query("""
            SELECT COUNT(s) FROM ChannelSession s
            WHERE s.doctor.id = :doctorId
              AND s.sessionDate = :sessionDate
              AND s.status <> com.medichannel.enums.SessionStatus.CANCELLED
              AND (:excludeId IS NULL OR s.id <> :excludeId)
              AND s.startTime < :endTime
              AND s.endTime > :startTime
            """)
    long countDoctorOverlaps(
            @Param("doctorId") UUID doctorId,
            @Param("sessionDate") LocalDate sessionDate,
            @Param("startTime") LocalTime startTime,
            @Param("endTime") LocalTime endTime,
            @Param("excludeId") UUID excludeId
    );

    /**
     * BR-02: Checks whether the room is already booked by a non-cancelled overlapping session on the same date.
     */
    @Query("""
            SELECT COUNT(s) FROM ChannelSession s
            WHERE s.room.id = :roomId
              AND s.sessionDate = :sessionDate
              AND s.status <> com.medichannel.enums.SessionStatus.CANCELLED
              AND (:excludeId IS NULL OR s.id <> :excludeId)
              AND s.startTime < :endTime
              AND s.endTime > :startTime
            """)
    long countRoomOverlaps(
            @Param("roomId") UUID roomId,
            @Param("sessionDate") LocalDate sessionDate,
            @Param("startTime") LocalTime startTime,
            @Param("endTime") LocalTime endTime,
            @Param("excludeId") UUID excludeId
    );
}


================================================================================
FILE: backend/src/main/java/com/medichannel/repository/ChatMessageRepository.java
================================================================================

package com.medichannel.repository;

import com.medichannel.entity.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ChatMessageRepository extends JpaRepository<ChatMessage, UUID> {
}


================================================================================
FILE: backend/src/main/java/com/medichannel/repository/ConsultationRepository.java
================================================================================

package com.medichannel.repository;

import com.medichannel.entity.Consultation;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ConsultationRepository extends JpaRepository<Consultation, UUID> {

    Optional<Consultation> findByAppointmentId(UUID appointmentId);

    List<Consultation> findByAppointmentIdIn(Collection<UUID> appointmentIds);

    @EntityGraph(attributePaths = {
            "appointment",
            "appointment.patient",
            "appointment.patient.user",
            "appointment.session",
            "appointment.session.room",
            "doctor",
            "doctor.user",
            "doctor.specialisation"
    })
    Optional<Consultation> findWithDetailsByAppointmentId(UUID appointmentId);
}


================================================================================
FILE: backend/src/main/java/com/medichannel/repository/DoctorRepository.java
================================================================================

package com.medichannel.repository;

import com.medichannel.entity.Doctor;
import com.medichannel.entity.UserAccount;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface DoctorRepository extends JpaRepository<Doctor, UUID> {

    @EntityGraph(attributePaths = {"user", "specialisation"})
    List<Doctor> findByActiveTrue();

    @Query("""
            SELECT d FROM Doctor d
            JOIN FETCH d.user u
            JOIN FETCH d.specialisation s
            WHERE d.active = TRUE
              AND (:specialisationId IS NULL OR s.id = :specialisationId)
            """)
    List<Doctor> findPublicCatalog(@Param("specialisationId") UUID specialisationId);

    @EntityGraph(attributePaths = {"user", "specialisation"})
    List<Doctor> findAllByOrderByCreatedAtDesc();

    @EntityGraph(attributePaths = {"user", "specialisation"})
    Optional<Doctor> findWithDetailsById(UUID id);

    @EntityGraph(attributePaths = {"user", "specialisation"})
    Optional<Doctor> findWithDetailsByUserId(UUID userId);

    Optional<Doctor> findBySlmcNumberIgnoreCase(String slmcNumber);

    boolean existsBySlmcNumberIgnoreCaseAndIdNot(String slmcNumber, UUID id);

    boolean existsByUserId(UUID userId);

    @Query("""
            SELECT u FROM UserAccount u
            WHERE u.role = com.medichannel.enums.Role.DOCTOR
              AND u.active = TRUE
              AND NOT EXISTS (SELECT d FROM Doctor d WHERE d.user.id = u.id)
            """)
    List<UserAccount> findUnassignedDoctorUsers();
}


================================================================================
FILE: backend/src/main/java/com/medichannel/repository/FeedbackRepository.java
================================================================================

package com.medichannel.repository;

import com.medichannel.entity.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface FeedbackRepository extends JpaRepository<Feedback, UUID> {
}


================================================================================
FILE: backend/src/main/java/com/medichannel/repository/NoticeRepository.java
================================================================================

package com.medichannel.repository;

import com.medichannel.entity.Notice;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface NoticeRepository extends JpaRepository<Notice, UUID> {

    List<Notice> findByPublishedTrueOrderByPublishedAtDesc();
}


================================================================================
FILE: backend/src/main/java/com/medichannel/repository/PatientRepository.java
================================================================================

package com.medichannel.repository;

import com.medichannel.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface PatientRepository extends JpaRepository<Patient, UUID> {

    boolean existsByNicHmac(String nicHmac);

    Optional<Patient> findByUserId(UUID userId);
}


================================================================================
FILE: backend/src/main/java/com/medichannel/repository/RoomRepository.java
================================================================================

package com.medichannel.repository;

import com.medichannel.entity.Room;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface RoomRepository extends JpaRepository<Room, UUID> {

    Optional<Room> findByName(String name);

    Optional<Room> findByNameIgnoreCase(String name);

    boolean existsByNameIgnoreCaseAndIdNot(String name, UUID id);

    List<Room> findByActiveTrueOrderByNameAsc();

    Page<Room> findByNameContainingIgnoreCase(String name, Pageable pageable);
}


================================================================================
FILE: backend/src/main/java/com/medichannel/repository/SpecialisationRepository.java
================================================================================

package com.medichannel.repository;

import com.medichannel.entity.Specialisation;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface SpecialisationRepository extends JpaRepository<Specialisation, UUID> {

    List<Specialisation> findByActiveTrueOrderByNameAsc();

    Optional<Specialisation> findByNameIgnoreCase(String name);

    boolean existsByNameIgnoreCaseAndIdNot(String name, UUID id);

    Page<Specialisation> findByNameContainingIgnoreCase(String name, Pageable pageable);
}


================================================================================
FILE: backend/src/main/java/com/medichannel/repository/UserAccountRepository.java
================================================================================

package com.medichannel.repository;

import com.medichannel.entity.UserAccount;
import com.medichannel.enums.Role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface UserAccountRepository extends JpaRepository<UserAccount, UUID> {

    Optional<UserAccount> findByEmailHmac(String emailHmac);

    boolean existsByEmailHmac(String emailHmac);

    boolean existsByRole(Role role);
}


================================================================================
FILE: backend/src/main/java/com/medichannel/security/AesGcmAttributeConverter.java
================================================================================

package com.medichannel.security;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

@Converter
public class AesGcmAttributeConverter implements AttributeConverter<String, String> {

    @Override
    public String convertToDatabaseColumn(String attribute) {
        if (attribute == null || attribute.isBlank()) {
            return attribute;
        }
        return EncryptionService.get().encrypt(attribute);
    }

    @Override
    public String convertToEntityAttribute(String dbData) {
        if (dbData == null || dbData.isBlank()) {
            return dbData;
        }
        return EncryptionService.get().decrypt(dbData);
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/security/AuthenticatedUser.java
================================================================================

package com.medichannel.security;

import com.medichannel.entity.UserAccount;
import com.medichannel.enums.Role;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;
import java.util.UUID;

public class AuthenticatedUser implements UserDetails {

    private final UserAccount user;

    public AuthenticatedUser(UserAccount user) {
        this.user = user;
    }

    public UserAccount getUser() {
        return user;
    }

    public UUID getId() {
        return user.getId();
    }

    public Role getRole() {
        return user.getRole();
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + user.getRole().name()));
    }

    @Override
    public String getPassword() {
        return user.getPasswordHash();
    }

    @Override
    public String getUsername() {
        return user.getId().toString();
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return !user.isLocked(java.time.Instant.now());
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return user.isActive();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/security/EncryptionService.java
================================================================================

package com.medichannel.security;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.Cipher;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.SecureRandom;
import java.util.Base64;

/**
 * AES-256-GCM with a fresh 12-byte IV for every value.
 * Stored format: Base64(IV || ciphertext || 128-bit tag).
 */
@Component
public class EncryptionService {

    private static final String TRANSFORMATION = "AES/GCM/NoPadding";
    private static final int GCM_IV_LENGTH = 12;
    private static final int GCM_TAG_LENGTH_BITS = 128;

    private static volatile EncryptionService instance;

    private final String aesKeyBase64;
    private SecretKey secretKey;
    private final SecureRandom secureRandom = new SecureRandom();

    public EncryptionService(@Value("${medichannel.crypto.aes-key}") String aesKeyBase64) {
        if (aesKeyBase64 == null || aesKeyBase64.isBlank()) {
            throw new IllegalStateException("AES_256_KEY must be provided via medichannel.crypto.aes-key");
        }
        byte[] keyBytes;
        try {
            keyBytes = Base64.getDecoder().decode(aesKeyBase64);
        } catch (IllegalArgumentException e) {
            throw new IllegalStateException("AES_256_KEY must be a valid Base64 string", e);
        }
        if (keyBytes.length != 32) {
            throw new IllegalStateException("AES_256_KEY must be a Base64-encoded 32-byte key");
        }
        this.aesKeyBase64 = aesKeyBase64;
        this.secretKey = new SecretKeySpec(keyBytes, "AES");
        instance = this;
    }

    @PostConstruct
    void init() {
        instance = this;
    }

    public static EncryptionService get() {
        EncryptionService current = instance;
        if (current == null) {
            throw new IllegalStateException("EncryptionService is not initialised");
        }
        return current;
    }

    public String encrypt(String plaintext) {
        if (plaintext == null || plaintext.isEmpty()) {
            return plaintext;
        }
        try {
            byte[] iv = new byte[GCM_IV_LENGTH];
            secureRandom.nextBytes(iv);

            Cipher cipher = Cipher.getInstance(TRANSFORMATION);
            cipher.init(Cipher.ENCRYPT_MODE, secretKey, new GCMParameterSpec(GCM_TAG_LENGTH_BITS, iv));
            byte[] cipherText = cipher.doFinal(plaintext.getBytes(StandardCharsets.UTF_8));

            ByteBuffer buffer = ByteBuffer.allocate(iv.length + cipherText.length);
            buffer.put(iv);
            buffer.put(cipherText);
            return Base64.getEncoder().encodeToString(buffer.array());
        } catch (GeneralSecurityException ex) {
            throw new IllegalStateException("Unable to encrypt value", ex);
        }
    }

    public String decrypt(String stored) {
        if (stored == null || stored.isEmpty()) {
            return stored;
        }
        try {
            byte[] combined = Base64.getDecoder().decode(stored);
            if (combined.length <= GCM_IV_LENGTH) {
                throw new IllegalStateException("Ciphertext is too short");
            }
            ByteBuffer buffer = ByteBuffer.wrap(combined);
            byte[] iv = new byte[GCM_IV_LENGTH];
            buffer.get(iv);
            byte[] cipherText = new byte[buffer.remaining()];
            buffer.get(cipherText);

            Cipher cipher = Cipher.getInstance(TRANSFORMATION);
            cipher.init(Cipher.DECRYPT_MODE, secretKey, new GCMParameterSpec(GCM_TAG_LENGTH_BITS, iv));
            return new String(cipher.doFinal(cipherText), StandardCharsets.UTF_8);
        } catch (GeneralSecurityException | IllegalArgumentException ex) {
            throw new IllegalStateException("Unable to decrypt value", ex);
        }
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/security/HmacSha256Hasher.java
================================================================================

package com.medichannel.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.util.Base64;
import java.util.HexFormat;
import java.util.Locale;

@Component
public class HmacSha256Hasher {

    private static final String HMAC_SHA256 = "HmacSHA256";

    private final byte[] hmacKey;

    public HmacSha256Hasher(@Value("${medichannel.crypto.hmac-key}") String hmacKeyBase64) {
        byte[] decoded = Base64.getDecoder().decode(hmacKeyBase64);
        if (decoded.length < 32) {
            throw new IllegalStateException("HMAC_SHA256_KEY must be a Base64-encoded key of at least 32 bytes");
        }
        this.hmacKey = decoded;
    }

    public String hashEmail(String email) {
        return hash(normaliseEmail(email));
    }

    public String hashNic(String nic) {
        return hash(normaliseNic(nic));
    }

    public static String normaliseEmail(String email) {
        return email == null ? "" : email.trim().toLowerCase(Locale.ROOT);
    }

    public static String normaliseNic(String nic) {
        return nic == null ? "" : nic.trim().toUpperCase(Locale.ROOT);
    }

    public String hash(String normalisedValue) {
        try {
            Mac mac = Mac.getInstance(HMAC_SHA256);
            mac.init(new SecretKeySpec(hmacKey, HMAC_SHA256));
            byte[] digest = mac.doFinal(normalisedValue.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        } catch (GeneralSecurityException ex) {
            throw new IllegalStateException("Unable to compute HMAC-SHA256", ex);
        }
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/security/JwtAuthenticationFilter.java
================================================================================

package com.medichannel.security;

import com.medichannel.repository.UserAccountRepository;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Arrays;
import java.util.UUID;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    public static final String ACCESS_COOKIE = "mc_token";

    private final JwtService jwtService;
    private final UserAccountRepository userAccountRepository;

    public JwtAuthenticationFilter(JwtService jwtService, UserAccountRepository userAccountRepository) {
        this.jwtService = jwtService;
        this.userAccountRepository = userAccountRepository;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        String token = resolveToken(request);
        if (token != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            try {
                UUID userId = jwtService.extractUserId(token);
                userAccountRepository.findById(userId)
                        .filter(user -> user.isActive() && !user.isLocked(java.time.Instant.now()))
                        .ifPresent(user -> {
                            AuthenticatedUser principal = new AuthenticatedUser(user);
                            UsernamePasswordAuthenticationToken authentication =
                                    new UsernamePasswordAuthenticationToken(principal, null, principal.getAuthorities());
                            authentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                            SecurityContextHolder.getContext().setAuthentication(authentication);
                        });
            } catch (JwtException | IllegalArgumentException ignored) {
                SecurityContextHolder.clearContext();
            }
        }
        filterChain.doFilter(request, response);
    }

    private String resolveToken(HttpServletRequest request) {
        String header = request.getHeader(HttpHeaders.AUTHORIZATION);
        if (header != null && header.startsWith("Bearer ")) {
            return header.substring(7);
        }
        Cookie[] cookies = request.getCookies();
        if (cookies == null) {
            return null;
        }
        return Arrays.stream(cookies)
                .filter(cookie -> ACCESS_COOKIE.equals(cookie.getName()))
                .map(Cookie::getValue)
                .findFirst()
                .orElse(null);
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/security/JwtService.java
================================================================================

package com.medichannel.security;

import com.medichannel.entity.UserAccount;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Date;
import java.util.UUID;

@Service
public class JwtService {

    private final SecretKey key;
    private final long expirationMs;

    public JwtService(
            @Value("${medichannel.jwt.secret}") String secret,
            @Value("${medichannel.jwt.expiration-ms}") long expirationMs
    ) {
        if (secret == null || secret.getBytes(StandardCharsets.UTF_8).length < 32) {
            throw new IllegalStateException("JWT_SECRET must be at least 32 characters");
        }
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        this.expirationMs = expirationMs;
    }

    public String issueToken(UserAccount user) {
        Instant now = Instant.now();
        Instant expiry = now.plusMillis(expirationMs);
        return Jwts.builder()
                .subject(user.getId().toString())
                .claim("role", user.getRole().name())
                .issuedAt(Date.from(now))
                .expiration(Date.from(expiry))
                .signWith(key)
                .compact();
    }

    public Claims parse(String token) {
        return Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    public UUID extractUserId(String token) {
        return UUID.fromString(parse(token).getSubject());
    }

    public long expirationMs() {
        return expirationMs;
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/security/MedicalPrivacyFilter.java
================================================================================

package com.medichannel.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.medichannel.dto.common.ApiError;
import com.medichannel.enums.Role;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.Instant;
import java.util.List;
import java.util.Locale;

@Component
public class MedicalPrivacyFilter extends OncePerRequestFilter {

    private static final List<String> CLINICAL_PREFIXES = List.of(
            "/api/consultations",
            "/api/chat",
            "/api/clinical"
    );

    private final ObjectMapper objectMapper;
    private final MedicalPrivacyGuard medicalPrivacyGuard;

    public MedicalPrivacyFilter(ObjectMapper objectMapper, MedicalPrivacyGuard medicalPrivacyGuard) {
        this.objectMapper = objectMapper;
        this.medicalPrivacyGuard = medicalPrivacyGuard;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        if (isClinicalPath(request.getRequestURI())) {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            if (authentication != null && authentication.getPrincipal() instanceof AuthenticatedUser principal
                    && medicalPrivacyGuard.isClinicalRoleBlocked(principal.getRole())) {
                deny(request, response);
                return;
            }
            if (authentication != null && authentication.getAuthorities().stream().anyMatch(a -> {
                try {
                    String role = a.getAuthority().replace("ROLE_", "");
                    return medicalPrivacyGuard.isClinicalRoleBlocked(Role.valueOf(role));
                } catch (IllegalArgumentException ignored) {
                    return false;
                }
            })) {
                deny(request, response);
                return;
            }
        }
        filterChain.doFilter(request, response);
    }

    private boolean isClinicalPath(String uri) {
        String path = uri.toLowerCase(Locale.ROOT);
        return CLINICAL_PREFIXES.stream().anyMatch(path::startsWith);
    }

    private void deny(HttpServletRequest request, HttpServletResponse response) throws IOException {
        response.setStatus(HttpStatus.FORBIDDEN.value());
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        ApiError error = new ApiError(
                Instant.now(),
                HttpStatus.FORBIDDEN.value(),
                HttpStatus.FORBIDDEN.getReasonPhrase(),
                "Clinical records are restricted",
                request.getRequestURI(),
                null
        );
        objectMapper.writeValue(response.getOutputStream(), error);
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/security/MedicalPrivacyGuard.java
================================================================================

package com.medichannel.security;

import com.medichannel.entity.UserAccount;
import com.medichannel.enums.Role;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Component;

import java.util.UUID;

/**
 * Server-side medical privacy rule: ADMIN and MANAGER must never read
 * consultation notes, prescriptions, reasons for visit, or chat messages.
 * Clinical data is visible only to the patient and the treating doctor.
 */
@Component
public class MedicalPrivacyGuard {

    public boolean isClinicalRoleBlocked(Role role) {
        return role == Role.ADMIN || role == Role.MANAGER;
    }

    public void assertNotStaffClinicalAccess(UserAccount user) {
        if (user == null || isClinicalRoleBlocked(user.getRole())) {
            throw new AccessDeniedException("Clinical records are restricted");
        }
    }

    public void assertCanReadClinical(UserAccount actor, UUID patientUserId, UUID doctorUserId) {
        assertNotStaffClinicalAccess(actor);
        if (actor.getRole() == Role.CUSTOMER && !actor.getId().equals(patientUserId)) {
            throw new AccessDeniedException("Clinical records are restricted");
        }
        if (actor.getRole() == Role.DOCTOR && !actor.getId().equals(doctorUserId)) {
            throw new AccessDeniedException("Clinical records are restricted");
        }
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/security/RestAccessDeniedHandler.java
================================================================================

package com.medichannel.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.medichannel.dto.common.ApiError;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.time.Instant;

@Component
public class RestAccessDeniedHandler implements AccessDeniedHandler {

    private final ObjectMapper objectMapper;

    public RestAccessDeniedHandler(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    @Override
    public void handle(
            HttpServletRequest request,
            HttpServletResponse response,
            AccessDeniedException accessDeniedException
    ) throws IOException {
        response.setStatus(HttpStatus.FORBIDDEN.value());
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        ApiError error = new ApiError(
                Instant.now(),
                HttpStatus.FORBIDDEN.value(),
                HttpStatus.FORBIDDEN.getReasonPhrase(),
                "You do not have permission to access this resource",
                request.getRequestURI(),
                null
        );
        objectMapper.writeValue(response.getOutputStream(), error);
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/security/RestAuthenticationEntryPoint.java
================================================================================

package com.medichannel.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.medichannel.dto.common.ApiError;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.time.Instant;

@Component
public class RestAuthenticationEntryPoint implements AuthenticationEntryPoint {

    private final ObjectMapper objectMapper;

    public RestAuthenticationEntryPoint(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    @Override
    public void commence(HttpServletRequest request, HttpServletResponse response, AuthenticationException authException)
            throws IOException {
        response.setStatus(HttpStatus.UNAUTHORIZED.value());
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        ApiError error = new ApiError(
                Instant.now(),
                HttpStatus.UNAUTHORIZED.value(),
                HttpStatus.UNAUTHORIZED.getReasonPhrase(),
                "Authentication required",
                request.getRequestURI(),
                null
        );
        objectMapper.writeValue(response.getOutputStream(), error);
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/service/AppointmentService.java
================================================================================


package com.medichannel.service;

import com.medichannel.dto.appointment.BookingRequest;
import com.medichannel.dto.appointment.BookingResponse;
import com.medichannel.dto.appointment.PatientAppointmentResponse;
import com.medichannel.entity.Appointment;
import com.medichannel.entity.ChannelSession;
import com.medichannel.entity.Patient;
import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.PaymentStatus;
import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;
import com.medichannel.event.SessionChangedEvent;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.AppointmentRepository;
import com.medichannel.repository.ChannelSessionRepository;
import com.medichannel.repository.PatientRepository;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.List;
import java.util.UUID;

@Service
public class AppointmentService {

    private static final ZoneId COLOMBO_ZONE =
            ZoneId.of("Asia/Colombo");

    private final AppointmentRepository appointmentRepository;
    private final ChannelSessionRepository sessionRepository;
    private final PatientRepository patientRepository;
    private final ApplicationEventPublisher eventPublisher;

    public AppointmentService(
            AppointmentRepository appointmentRepository,
            ChannelSessionRepository sessionRepository,
            PatientRepository patientRepository,
            ApplicationEventPublisher eventPublisher
    ) {
        this.appointmentRepository = appointmentRepository;
        this.sessionRepository = sessionRepository;
        this.patientRepository = patientRepository;
        this.eventPublisher = eventPublisher;
    }

    @Transactional
    public BookingResponse bookAppointment(
            UUID userId,
            BookingRequest request
    ) {

        // 1. Find logged-in patient.
        Patient patient = patientRepository.findByUserId(userId)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "Patient record not found"
                ));

        // 2. Lock session.
        ChannelSession session = sessionRepository
                .findByIdForUpdate(request.sessionId())
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "Session not found"
                ));

        // 3. Check session status.
        if (session.getStatus() != SessionStatus.OPEN) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "This session is not open for booking"
            );
        }

        // 4. Check booking deadline.
        LocalDateTime now = LocalDateTime.now(COLOMBO_ZONE);

        LocalDateTime sessionStart = session.getSessionDate()
                .atTime(session.getStartTime());

        long cutoffMinutes =
                session.getSessionType() == SessionType.PHYSICAL
                        ? 60 : 30;

        LocalDateTime bookingDeadline =
                sessionStart.minusMinutes(cutoffMinutes);

        if (!now.isBefore(bookingDeadline)) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "Booking is closed for this session"
            );
        }

        // 5. Check existing appointments.
        List<Appointment> existingAppointments =
                appointmentRepository.findBySessionIdOrderByAppointmentNumberAsc(
                        session.getId()
                );

        boolean alreadyBooked = existingAppointments.stream()
                .anyMatch(a ->
                        a.getPatient().getId().equals(patient.getId())
                                && a.getStatus() != AppointmentStatus.CANCELLED
                );

        if (alreadyBooked) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "You already have an active appointment in this session"
            );
        }

        // 6. Check available capacity.
        long activeAppointments =
                appointmentRepository.countActiveBySessionId(
                        session.getId()
                );

        if (activeAppointments >= session.getMaxPatients()) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "This session is fully booked"
            );
        }

        // 7. Generate appointment number.
        int appointmentNumber =
                appointmentRepository.findMaxNumberBySessionId(
                        session.getId()
                ) + 1;

        if (appointmentNumber > session.getMaxPatients()) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "No appointment numbers are available"
            );
        }

        // 8. Calculate estimated consultation time.
        long estimatedMinutes =
                (long) (appointmentNumber - 1)
                        * session.getMinutesPerPatient()
                        + session.getDelayMinutes();

        var estimatedTime = session.getStartTime()
                .plusMinutes(estimatedMinutes);

        // 9. Create appointment.
        Appointment appointment = new Appointment();

        appointment.setSession(session);
        appointment.setPatient(patient);
        appointment.setAppointmentNumber(appointmentNumber);
        appointment.setAppointmentType(session.getSessionType());
        appointment.setReasonForVisit(
                request.reasonForVisit().trim()
        );
        appointment.setEstimatedTime(estimatedTime);
        appointment.setStatus(AppointmentStatus.BOOKED);
        appointment.setPaymentStatus(PaymentStatus.PENDING);

        appointment.setBookingReference(
                generateBookingReference()
        );

        // 10. Save appointment.
        Appointment saved = appointmentRepository.saveAndFlush(
                appointment
        );

        // 11. Calculate remaining slots.
        int numbersLeft = session.getMaxPatients()
                - (int) appointmentRepository.countActiveBySessionId(
                        session.getId()
                );

        // 12. Publish session update.
        eventPublisher.publishEvent(new SessionChangedEvent(
                session.getId(),
                SessionChangedEvent.ChangeType.UPDATED,
                session.getStatus(),
                session.getDelayMinutes(),
                numbersLeft,
                List.of()
        ));

        // 13. Return booking response.
        return new BookingResponse(
                saved.getId(),
                saved.getBookingReference(),
                saved.getAppointmentNumber(),
                session.getDoctor().getUser().getFullName(),
                session.getDoctor().getSpecialisation().getName(),
                session.getSessionDate(),
                session.getStartTime(),
                saved.getEstimatedTime(),
                session.getSessionType().name(),
                session.getFee(),
                saved.getStatus(),
                saved.getPaymentStatus()
        );
    }

    // Generate booking reference.
    private String generateBookingReference() {
        return "MC-" + UUID.randomUUID()
                .toString()
                .replace("-", "")
                .substring(0, 17)
                .toUpperCase();
    }

    // Get logged-in patient's appointments.
    @Transactional(readOnly = true)
    public List<PatientAppointmentResponse> getMyAppointments(
            UUID userId
    ) {

        // IMPORTANT: Matches AppointmentRepository method name.
        List<Appointment> appointments =
                appointmentRepository.findMyAppointments(userId);

        return appointments.stream()
                .map(appointment -> {

                    ChannelSession session = appointment.getSession();

                    String roomName = session.getRoom() != null
                            ? session.getRoom().getName()
                            : "Online";

                    return new PatientAppointmentResponse(
                            appointment.getId(),
                            appointment.getBookingReference(),
                            appointment.getAppointmentNumber(),
                            session.getDoctor().getUser().getFullName(),
                            session.getDoctor().getSpecialisation().getName(),
                            session.getSessionDate(),
                            session.getStartTime(),
                            appointment.getEstimatedTime(),
                            appointment.getAppointmentType(),
                            session.getFee(),
                            roomName,
                            session.getNowServing(),
                            appointment.getStatus(),
                            appointment.getPaymentStatus()
                    );
                })
                .toList();
    }

   @Transactional
public void cancelAppointment(
        UUID userId,
        UUID appointmentId
) {

    // 1. Find appointment.
    Appointment appointment = appointmentRepository
            .findWithDetailsById(appointmentId)
            .orElseThrow(() -> new ApiException(
                    HttpStatus.NOT_FOUND,
                    "Appointment not found"
            ));

    // 2. Verify appointment belongs to logged-in patient.
    if (!appointment.getPatient().getUser().getId().equals(userId)) {
        throw new ApiException(
                HttpStatus.NOT_FOUND,
                "Appointment not found"
        );
    }

    // 3. Check appointment status.
    if (appointment.getStatus() != AppointmentStatus.BOOKED) {
        throw new ApiException(
                HttpStatus.CONFLICT,
                "Only booked appointments can be cancelled"
        );
    }

    // 4. Lock session.
    UUID sessionId = appointment.getSession().getId();

    ChannelSession session = sessionRepository
            .findByIdForUpdate(sessionId)
            .orElseThrow(() -> new ApiException(
                    HttpStatus.NOT_FOUND,
                    "Session not found"
            ));

    // 5. Cancel appointment.
    appointment.setStatus(AppointmentStatus.CANCELLED);
    appointment.setCancelledAt(Instant.now());

    appointmentRepository.saveAndFlush(appointment);

    // 6. Calculate remaining slots.
    int numbersLeft = session.getMaxPatients()
            - (int) appointmentRepository.countActiveBySessionId(
                    sessionId
            );

    // 7. Notify session updates.
    eventPublisher.publishEvent(new SessionChangedEvent(
            sessionId,
            SessionChangedEvent.ChangeType.UPDATED,
            session.getStatus(),
            session.getDelayMinutes(),
            numbersLeft,
            List.of()
    ));
}

}


================================================================================
FILE: backend/src/main/java/com/medichannel/service/AuditService.java
================================================================================


package com.medichannel.service;

import com.medichannel.entity.AuditLog;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.AuditAction;
import com.medichannel.repository.AuditLogRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
public class AuditService {

    private final AuditLogRepository auditLogRepository;

    public AuditService(AuditLogRepository auditLogRepository) {
        this.auditLogRepository = auditLogRepository;
    }

    @Transactional(propagation = Propagation.REQUIRED)
    public void record(
            UserAccount user,
            AuditAction action,
            String entityType,
            UUID entityId,
            String ipAddress
    ) {
        AuditLog log = new AuditLog();

        log.setUser(user);
        log.setAction(action);
        log.setEntityType(entityType);
        log.setEntityId(entityId);

        if (ipAddress != null && ipAddress.length() > 45) {
            ipAddress = ipAddress.substring(0, 45);
        }

        log.setIpAddress(ipAddress);

        auditLogRepository.save(log);
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/service/AuthService.java
================================================================================

package com.medichannel.service;

import com.medichannel.dto.auth.AuthResponse;
import com.medichannel.dto.auth.ChangePasswordRequest;
import com.medichannel.dto.auth.LoginRequest;
import com.medichannel.dto.auth.MeResponse;
import com.medichannel.dto.auth.RegisterPatientRequest;
import com.medichannel.entity.Patient;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.AuditAction;
import com.medichannel.enums.Role;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.PatientRepository;
import com.medichannel.repository.UserAccountRepository;
import com.medichannel.security.HmacSha256Hasher;
import com.medichannel.security.JwtService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.Duration;

@Service
public class AuthService {

    static final String GENERIC_LOGIN_ERROR = "Invalid email or password";
    private static final String DUMMY_BCRYPT = "$2a$10$7EqJtq98hPqEX7fNZaYDKO0dCnQ6N/j/3m.kYg3aQ1v3nG2p6q2eW";

    private final UserAccountRepository userAccountRepository;
    private final PatientRepository patientRepository;
    private final PasswordEncoder passwordEncoder;
    private final HmacSha256Hasher hmacSha256Hasher;
    private final JwtService jwtService;
    private final AuditService auditService;
    private final int maxAttempts;
    private final Duration lockDuration;

    public AuthService(
            UserAccountRepository userAccountRepository,
            PatientRepository patientRepository,
            PasswordEncoder passwordEncoder,
            HmacSha256Hasher hmacSha256Hasher,
            JwtService jwtService,
            AuditService auditService,
            @Value("${medichannel.lockout.max-attempts}") int maxAttempts,
            @Value("${medichannel.lockout.duration-minutes}") long lockMinutes
    ) {
        this.userAccountRepository = userAccountRepository;
        this.patientRepository = patientRepository;
        this.passwordEncoder = passwordEncoder;
        this.hmacSha256Hasher = hmacSha256Hasher;
        this.jwtService = jwtService;
        this.auditService = auditService;
        this.maxAttempts = maxAttempts;
        this.lockDuration = Duration.ofMinutes(lockMinutes);
    }

    @Transactional(noRollbackFor = ApiException.class)
    public AuthResponse login(LoginRequest request, String ipAddress) {
        String emailHmac = hmacSha256Hasher.hashEmail(request.email());
        UserAccount user = userAccountRepository.findByEmailHmac(emailHmac).orElse(null);

        if (user == null) {
            passwordEncoder.matches(request.password(), DUMMY_BCRYPT);
            throw invalidLogin();
        }

        Instant now = Instant.now();
        if (user.isLocked(now) || !user.isActive()) {
            auditService.record(user, AuditAction.LOGIN_FAILURE, "USER", user.getId(), ipAddress);
            throw invalidLogin();
        }

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            int attempts = user.getFailedLoginAttempts() + 1;
            user.setFailedLoginAttempts(attempts);
            if (attempts >= maxAttempts) {
                user.setLockedUntil(now.plus(lockDuration));
                auditService.record(user, AuditAction.ACCOUNT_LOCKED, "USER", user.getId(), ipAddress);
            }
            userAccountRepository.save(user);
            auditService.record(user, AuditAction.LOGIN_FAILURE, "USER", user.getId(), ipAddress);
            throw invalidLogin();
        }

        user.setFailedLoginAttempts(0);
        user.setLockedUntil(null);
        user.setLastLoginAt(now);
        userAccountRepository.save(user);
        auditService.record(user, AuditAction.LOGIN_SUCCESS, "USER", user.getId(), ipAddress);

        return toAuthResponse(user);
    }

    @Transactional
    public AuthResponse registerPatient(RegisterPatientRequest request, String ipAddress) {
        String emailHmac = hmacSha256Hasher.hashEmail(request.email());
        String nicHmac = hmacSha256Hasher.hashNic(request.nic());

        if (userAccountRepository.existsByEmailHmac(emailHmac) || patientRepository.existsByNicHmac(nicHmac)) {
            throw new ApiException(HttpStatus.CONFLICT, "An account with these details already exists");
        }

        try {
            UserAccount user = new UserAccount();
            user.setEmail(HmacSha256Hasher.normaliseEmail(request.email()));
            user.setEmailHmac(emailHmac);
            user.setFullName(request.fullName().trim());
            user.setPasswordHash(passwordEncoder.encode(request.password()));
            user.setRole(Role.CUSTOMER);
            userAccountRepository.save(user);

            Patient patient = new Patient();
            patient.setUser(user);
            patient.setNic(HmacSha256Hasher.normaliseNic(request.nic()));
            patient.setNicHmac(nicHmac);
            patient.setDateOfBirth(request.dateOfBirth().toString());
            patient.setGender(request.gender());
            patient.setPhone(request.phone().trim());
            patient.setAddress(request.address().trim());
            patientRepository.save(patient);

            auditService.record(user, AuditAction.ACCOUNT_CREATED, "USER", user.getId(), ipAddress);
            return toAuthResponse(user);
        } catch (DataIntegrityViolationException ex) {
            throw new ApiException(HttpStatus.CONFLICT, "An account with these details already exists");
        }
    }

    @Transactional(readOnly = true)
    public MeResponse me(UserAccount user) {
        return new MeResponse(
                user.getId(),
                user.getRole(),
                user.getFullName(),
                user.getEmail(),
                user.isMustChangePassword()
        );
    }

    @Transactional
    public void changePassword(UserAccount user, ChangePasswordRequest request, String ipAddress) {
        UserAccount target = userAccountRepository.findById(user.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));

        if (!passwordEncoder.matches(request.currentPassword(), target.getPasswordHash())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Current password does not match");
        }

        if (request.newPassword().equals(request.currentPassword())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "New password cannot be the same as the current password");
        }

        target.setPasswordHash(passwordEncoder.encode(request.newPassword()));
        target.setMustChangePassword(false);
        target.setFailedLoginAttempts(0);
        userAccountRepository.save(target);

        auditService.record(target, AuditAction.PASSWORD_CHANGED, "USER", target.getId(), ipAddress);
    }

    private AuthResponse toAuthResponse(UserAccount user) {
        return new AuthResponse(
                jwtService.issueToken(user),
                user.getId(),
                user.getRole(),
                user.getFullName(),
                user.isMustChangePassword()
        );
    }

    private ApiException invalidLogin() {
        return new ApiException(HttpStatus.UNAUTHORIZED, GENERIC_LOGIN_ERROR);
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/service/ChannelSessionService.java
================================================================================

package com.medichannel.service;

import com.medichannel.dto.common.PageResponse;
import com.medichannel.dto.session.PublicSessionDto;
import com.medichannel.dto.session.SessionCreateRequest;
import com.medichannel.dto.session.SessionDelayRequest;
import com.medichannel.dto.session.SessionResponse;
import com.medichannel.dto.session.SessionUpdateRequest;
import com.medichannel.entity.Appointment;
import com.medichannel.entity.ChannelSession;
import com.medichannel.entity.Doctor;
import com.medichannel.entity.Room;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.AuditAction;
import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;
import com.medichannel.event.SessionChangedEvent;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.AppointmentRepository;
import com.medichannel.repository.ChannelSessionRepository;
import com.medichannel.repository.DoctorRepository;
import com.medichannel.repository.RoomRepository;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.UUID;

@Service
public class ChannelSessionService {

    public static final ZoneId COLOMBO_ZONE = ZoneId.of("Asia/Colombo");

    private final ChannelSessionRepository sessionRepository;
    private final DoctorRepository doctorRepository;
    private final RoomRepository roomRepository;
    private final AppointmentRepository appointmentRepository;
    private final AuditService auditService;
    private final ApplicationEventPublisher eventPublisher;

    public ChannelSessionService(
            ChannelSessionRepository sessionRepository,
            DoctorRepository doctorRepository,
            RoomRepository roomRepository,
            AppointmentRepository appointmentRepository,
            AuditService auditService,
            ApplicationEventPublisher eventPublisher
    ) {
        this.sessionRepository = sessionRepository;
        this.doctorRepository = doctorRepository;
        this.roomRepository = roomRepository;
        this.appointmentRepository = appointmentRepository;
        this.auditService = auditService;
        this.eventPublisher = eventPublisher;
    }

    // ==================== MANAGER OPERATIONS ====================

    @Transactional(readOnly = true)
    public PageResponse<SessionResponse> listManagerSessions(
            UUID doctorId,
            UUID specialisationId,
            LocalDate date,
            SessionType sessionType,
            SessionStatus status,
            String search,
            int page,
            int size
    ) {
        String needle = (search == null || search.isBlank()) ? null : search.trim().toLowerCase(Locale.ROOT);

        List<SessionResponse> filtered = sessionRepository.findAllByOrderBySessionDateDescStartTimeAsc().stream()
                .filter(s -> doctorId == null || s.getDoctor().getId().equals(doctorId))
                .filter(s -> specialisationId == null || s.getDoctor().getSpecialisation().getId().equals(specialisationId))
                .filter(s -> date == null || s.getSessionDate().equals(date))
                .filter(s -> sessionType == null || s.getSessionType() == sessionType)
                .filter(s -> status == null || s.getStatus() == status)
                .map(this::toSessionResponse)
                .filter(s -> needle == null
                        || containsIgnoreCase(s.doctorName(), needle)
                        || containsIgnoreCase(s.specialisationName(), needle)
                        || containsIgnoreCase(s.roomName(), needle))
                .toList();

        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);
        int total = filtered.size();
        int fromIndex = Math.min(safePage * safeSize, total);
        int toIndex = Math.min(fromIndex + safeSize, total);
        int totalPages = total == 0 ? 0 : (int) Math.ceil((double) total / safeSize);

        return new PageResponse<>(
                List.copyOf(filtered.subList(fromIndex, toIndex)),
                safePage,
                safeSize,
                total,
                totalPages
        );
    }

    @Transactional(readOnly = true)
    public SessionResponse getManagerSession(UUID id) {
        ChannelSession session = sessionRepository.findWithDetailsById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Session not found"));
        return toSessionResponse(session);
    }

    @CacheEvict(value = {"publicDoctors", "publicSpecialisations"}, allEntries = true)
    @Transactional
    public SessionResponse createSession(SessionCreateRequest request) {
        validateScheduleTimes(request.sessionDate(), request.startTime(), request.endTime());

        SessionStatus initialStatus = request.status() == null ? SessionStatus.SCHEDULED : request.status();
        if (initialStatus != SessionStatus.SCHEDULED && initialStatus != SessionStatus.OPEN) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "New sessions can only start with SCHEDULED or OPEN status");
        }

        Doctor doctor = doctorRepository.findWithDetailsById(request.doctorId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Doctor not found"));
        if (!doctor.isActive()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Cannot schedule a session for an inactive doctor");
        }

        Room room = resolveAndValidateRoom(request.sessionType(), request.roomId(), null);

        enforceNoClashes(
                doctor.getId(),
                room == null ? null : room.getId(),
                request.sessionDate(),
                request.startTime(),
                request.endTime(),
                null
        );

        ChannelSession session = new ChannelSession();
        session.setDoctor(doctor);
        session.setRoom(room);
        session.setSessionDate(request.sessionDate());
        session.setStartTime(request.startTime());
        session.setEndTime(request.endTime());
        session.setSessionType(request.sessionType());
        session.setMaxPatients(request.maxPatients());
        session.setMinutesPerPatient(request.minutesPerPatient());
        session.setFee(request.fee());
        session.setDelayMinutes(0);
        session.setStatus(initialStatus);

        ChannelSession saved = sessionRepository.save(session);
        SessionResponse response = toSessionResponse(saved);

        eventPublisher.publishEvent(new SessionChangedEvent(
                saved.getId(),
                SessionChangedEvent.ChangeType.CREATED,
                saved.getStatus(),
                saved.getDelayMinutes(),
                response.numbersLeft(),
                List.of()
        ));

        return response;
    }

    @CacheEvict(value = {"publicDoctors", "publicSpecialisations"}, allEntries = true)
    @Transactional
    public SessionResponse updateSession(UUID id, SessionUpdateRequest request) {
        ChannelSession session = sessionRepository.findWithDetailsById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Session not found"));

        if (session.getStatus() != SessionStatus.SCHEDULED && session.getStatus() != SessionStatus.OPEN) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Only SCHEDULED or OPEN sessions can be edited");
        }

        validateScheduleTimes(request.sessionDate(), request.startTime(), request.endTime());

        int highestIssuedNumber = appointmentRepository.findMaxNumberBySessionId(id);
        if (request.maxPatients() < highestIssuedNumber) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Maximum patients cannot be lower than already issued appointment number (" + highestIssuedNumber + ")"
            );
        }
        if (highestIssuedNumber > 0 && request.sessionType() != session.getSessionType()) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Cannot change session type after appointments have already been booked"
            );
        }

        Doctor doctor = doctorRepository.findWithDetailsById(request.doctorId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Doctor not found"));
        boolean doctorChanged = !doctor.getId().equals(session.getDoctor().getId());
        if (doctorChanged && !doctor.isActive()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Cannot assign an inactive doctor");
        }

        UUID existingRoomId = session.getRoom() == null ? null : session.getRoom().getId();
        Room room = resolveAndValidateRoom(request.sessionType(), request.roomId(), existingRoomId);

        enforceNoClashes(
                doctor.getId(),
                room == null ? null : room.getId(),
                request.sessionDate(),
                request.startTime(),
                request.endTime(),
                id
        );

        boolean timingChanged = !session.getStartTime().equals(request.startTime())
                || session.getMinutesPerPatient() != request.minutesPerPatient();

        session.setDoctor(doctor);
        session.setRoom(room);
        session.setSessionDate(request.sessionDate());
        session.setStartTime(request.startTime());
        session.setEndTime(request.endTime());
        session.setSessionType(request.sessionType());
        session.setMaxPatients(request.maxPatients());
        session.setMinutesPerPatient(request.minutesPerPatient());
        session.setFee(request.fee());

        ChannelSession saved = sessionRepository.save(session);

        List<UUID> affectedIds = List.of();
        if (timingChanged) {
            affectedIds = recalculateAppointmentTimes(saved);
        }

        SessionResponse response = toSessionResponse(saved);
        eventPublisher.publishEvent(new SessionChangedEvent(
                saved.getId(),
                SessionChangedEvent.ChangeType.UPDATED,
                saved.getStatus(),
                saved.getDelayMinutes(),
                response.numbersLeft(),
                affectedIds
        ));

        return response;
    }

    @CacheEvict(value = {"publicDoctors", "publicSpecialisations"}, allEntries = true)
    @Transactional
    public SessionResponse updateSessionStatus(UUID id, SessionStatus newStatus) {
        ChannelSession session = sessionRepository.findWithDetailsById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Session not found"));

        if (newStatus != SessionStatus.SCHEDULED && newStatus != SessionStatus.OPEN) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Managers can only switch session status between SCHEDULED and OPEN; use the cancel endpoint to cancel"
            );
        }
        if (session.getStatus() != SessionStatus.SCHEDULED && session.getStatus() != SessionStatus.OPEN) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Cannot change status of a session that is " + session.getStatus()
            );
        }

        session.setStatus(newStatus);
        ChannelSession saved = sessionRepository.save(session);
        SessionResponse response = toSessionResponse(saved);

        eventPublisher.publishEvent(new SessionChangedEvent(
                saved.getId(),
                SessionChangedEvent.ChangeType.STATUS_CHANGED,
                saved.getStatus(),
                saved.getDelayMinutes(),
                response.numbersLeft(),
                List.of()
        ));

        return response;
    }

    @CacheEvict(value = {"publicDoctors", "publicSpecialisations"}, allEntries = true)
    @Transactional
    public SessionResponse delaySession(UUID id, SessionDelayRequest request) {
        ChannelSession session = sessionRepository.findWithDetailsById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Session not found"));

        if (session.getStatus() == SessionStatus.COMPLETED || session.getStatus() == SessionStatus.CANCELLED) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Cannot delay a session that is " + session.getStatus()
            );
        }

        session.setDelayMinutes(request.delayMinutes());
        ChannelSession saved = sessionRepository.save(session);

        List<UUID> affectedIds = recalculateAppointmentTimes(saved);
        SessionResponse response = toSessionResponse(saved);

        eventPublisher.publishEvent(new SessionChangedEvent(
                saved.getId(),
                SessionChangedEvent.ChangeType.DELAYED,
                saved.getStatus(),
                saved.getDelayMinutes(),
                response.numbersLeft(),
                affectedIds
        ));

        return response;
    }

    @CacheEvict(value = {"publicDoctors", "publicSpecialisations"}, allEntries = true)
    @Transactional
    public SessionResponse cancelSession(UUID id, UserAccount actor, String ipAddress) {
        ChannelSession session = sessionRepository.findWithDetailsById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Session not found"));

        if (session.getStatus() == SessionStatus.CANCELLED) {
            throw new ApiException(HttpStatus.CONFLICT, "Session is already cancelled");
        }
        if (session.getStatus() == SessionStatus.COMPLETED) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Completed sessions cannot be cancelled");
        }

        session.setStatus(SessionStatus.CANCELLED);
        ChannelSession saved = sessionRepository.save(session);

        Instant now = Instant.now();
        List<Appointment> appointments = appointmentRepository.findBySessionIdOrderByAppointmentNumberAsc(id);
        List<Appointment> updatedAppointments = new ArrayList<>();
        List<UUID> affectedIds = new ArrayList<>();

        for (Appointment appointment : appointments) {
            if (appointment.getStatus() != AppointmentStatus.CANCELLED
                    && appointment.getStatus() != AppointmentStatus.COMPLETED) {
                appointment.setStatus(AppointmentStatus.CANCELLED);
                appointment.setCancelledAt(now);
                updatedAppointments.add(appointment);
                if (appointment.getPatient() != null && appointment.getPatient().getId() != null) {
                    affectedIds.add(appointment.getPatient().getId());
                }
            }
        }
        if (!updatedAppointments.isEmpty()) {
            appointmentRepository.saveAll(updatedAppointments);
        }

        auditService.record(actor, AuditAction.SESSION_CANCELLED, "ChannelSession", saved.getId(), ipAddress);

        eventPublisher.publishEvent(new SessionChangedEvent(
                saved.getId(),
                SessionChangedEvent.ChangeType.CANCELLED,
                saved.getStatus(),
                saved.getDelayMinutes(),
                0,
                affectedIds
        ));

        return toSessionResponse(saved);
    }

    // ==================== PUBLIC SEARCH ====================

    @Transactional(readOnly = true)
    public List<PublicSessionDto> searchPublicSessions(
            UUID doctorId,
            UUID specialisationId,
            String doctorName,
            LocalDate date,
            SessionType sessionType
    ) {
        LocalDate fromDate = date != null ? date : LocalDate.now(COLOMBO_ZONE);
        String needle = (doctorName == null || doctorName.isBlank()) ? null : doctorName.trim().toLowerCase(Locale.ROOT);

        return sessionRepository.findBySessionDateGreaterThanEqualOrderBySessionDateAscStartTimeAsc(fromDate).stream()
                .filter(s -> s.getStatus() == SessionStatus.SCHEDULED
                        || s.getStatus() == SessionStatus.OPEN
                        || s.getStatus() == SessionStatus.IN_PROGRESS)
                .filter(s -> s.getDoctor().isActive())
                .filter(s -> doctorId == null || s.getDoctor().getId().equals(doctorId))
                .filter(s -> specialisationId == null || s.getDoctor().getSpecialisation().getId().equals(specialisationId))
                .filter(s -> date == null || s.getSessionDate().equals(date))
                .filter(s -> sessionType == null || s.getSessionType() == sessionType)
                .map(this::toPublicSessionDto)
                .filter(s -> needle == null || containsIgnoreCase(s.doctorName(), needle))
                .toList();
    }

    @Transactional(readOnly = true)
    public PublicSessionDto getPublicSession(UUID id) {
        ChannelSession session = sessionRepository.findWithDetailsById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Session not found"));
        return toPublicSessionDto(session);
    }

    // ==================== BUSINESS RULE HELPERS ====================

    /**
     * BR-06: Estimated time = start time + (number - 1) * minutes per patient + session delay.
     */
    public LocalTime calculateEstimatedTime(
            LocalTime startTime,
            int appointmentNumber,
            int minutesPerPatient,
            int delayMinutes
    ) {
        long offsetMinutes = (long) Math.max(appointmentNumber - 1, 0) * minutesPerPatient + delayMinutes;
        return startTime.plusMinutes(offsetMinutes);
    }

    private void validateScheduleTimes(LocalDate sessionDate, LocalTime startTime, LocalTime endTime) {
        LocalDate todayColombo = LocalDate.now(COLOMBO_ZONE);
        if (sessionDate.isBefore(todayColombo)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Session date cannot be in the past");
        }
        if (!startTime.isBefore(endTime)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Start time must be earlier than end time");
        }
    }

    /**
     * BR-01: Physical sessions require an active room; online sessions must not specify a room.
     */
    private Room resolveAndValidateRoom(SessionType sessionType, UUID roomId, UUID existingRoomId) {
        if (sessionType == SessionType.ONLINE) {
            if (roomId != null) {
                throw new ApiException(HttpStatus.BAD_REQUEST, "Online sessions must not be assigned a physical room");
            }
            return null;
        }

        if (roomId == null) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Physical sessions require a room");
        }
        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Room not found"));
        boolean roomChanged = !room.getId().equals(existingRoomId);
        if (roomChanged && !room.isActive()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Cannot assign an inactive room");
        }
        return room;
    }

    /**
     * BR-02: Prevent overlapping sessions for the same doctor or same room.
     */
    private void enforceNoClashes(
            UUID doctorId,
            UUID roomId,
            LocalDate sessionDate,
            LocalTime startTime,
            LocalTime endTime,
            UUID excludeSessionId
    ) {
        if (sessionRepository.countDoctorOverlaps(doctorId, sessionDate, startTime, endTime, excludeSessionId) > 0) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "Doctor already has an overlapping session on " + sessionDate + " between " + startTime + " and " + endTime
            );
        }
        if (roomId != null
                && sessionRepository.countRoomOverlaps(roomId, sessionDate, startTime, endTime, excludeSessionId) > 0) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "Selected room is already booked for an overlapping session on " + sessionDate
            );
        }
    }

    private List<UUID> recalculateAppointmentTimes(ChannelSession session) {
        List<Appointment> appointments = appointmentRepository.findBySessionIdOrderByAppointmentNumberAsc(session.getId());
        List<Appointment> toSave = new ArrayList<>();
        List<UUID> affectedIds = new ArrayList<>();

        for (Appointment appointment : appointments) {
            if (appointment.getStatus() != AppointmentStatus.CANCELLED
                    && appointment.getStatus() != AppointmentStatus.COMPLETED
                    && appointment.getStatus() != AppointmentStatus.NO_SHOW) {
                appointment.setEstimatedTime(calculateEstimatedTime(
                        session.getStartTime(),
                        appointment.getAppointmentNumber(),
                        session.getMinutesPerPatient(),
                        session.getDelayMinutes()
                ));
                toSave.add(appointment);
                if (appointment.getPatient() != null && appointment.getPatient().getId() != null) {
                    affectedIds.add(appointment.getPatient().getId());
                }
            }
        }
        if (!toSave.isEmpty()) {
            appointmentRepository.saveAll(toSave);
        }
        return affectedIds;
    }

    private int computeNumbersLeft(ChannelSession session) {
        if (session.getStatus() == SessionStatus.CANCELLED || session.getStatus() == SessionStatus.COMPLETED) {
            return 0;
        }
        int highestIssued = appointmentRepository.findMaxNumberBySessionId(session.getId());
        return Math.max(0, session.getMaxPatients() - highestIssued);
    }

    private boolean containsIgnoreCase(String value, String lowerNeedle) {
        return value != null && value.toLowerCase(Locale.ROOT).contains(lowerNeedle);
    }

    private SessionResponse toSessionResponse(ChannelSession s) {
        int bookedCount = (int) appointmentRepository.countActiveBySessionId(s.getId());
        int numbersLeft = computeNumbersLeft(s);
        return new SessionResponse(
                s.getId(),
                s.getDoctor().getId(),
                s.getDoctor().getUser().getFullName(),
                s.getDoctor().getSlmcNumber(),
                s.getDoctor().getSpecialisation().getId(),
                s.getDoctor().getSpecialisation().getName(),
                s.getRoom() == null ? null : s.getRoom().getId(),
                s.getRoom() == null ? null : s.getRoom().getName(),
                s.getRoom() == null ? null : s.getRoom().getLocation(),
                s.getSessionDate(),
                s.getStartTime(),
                s.getEndTime(),
                s.getSessionType(),
                s.getMaxPatients(),
                s.getMinutesPerPatient(),
                s.getFee(),
                s.getDelayMinutes(),
                s.getStatus(),
                s.getNowServing(),
                bookedCount,
                numbersLeft,
                s.getCreatedAt(),
                s.getUpdatedAt()
        );
    }

    private PublicSessionDto toPublicSessionDto(ChannelSession s) {
        return new PublicSessionDto(
                s.getId(),
                s.getDoctor().getId(),
                s.getDoctor().getUser().getFullName(),
                s.getDoctor().getQualifications(),
                s.getDoctor().getSpecialisation().getId(),
                s.getDoctor().getSpecialisation().getName(),
                s.getRoom() == null ? null : s.getRoom().getName(),
                s.getRoom() == null ? null : s.getRoom().getLocation(),
                s.getSessionDate(),
                s.getStartTime(),
                s.getEndTime(),
                s.getSessionType(),
                s.getMaxPatients(),
                s.getMinutesPerPatient(),
                s.getFee(),
                s.getDelayMinutes(),
                s.getStatus(),
                s.getNowServing(),
                computeNumbersLeft(s)
        );
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/service/ConsultationService.java
================================================================================

package com.medichannel.service;

import com.medichannel.dto.consultation.ConsultationResponse;
import com.medichannel.dto.consultation.ConsultationUpsertRequest;
import com.medichannel.entity.Appointment;
import com.medichannel.entity.ChannelSession;
import com.medichannel.entity.Consultation;
import com.medichannel.entity.Doctor;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.AuditAction;
import com.medichannel.enums.Role;
import com.medichannel.event.QueueUpdatedEvent;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.AppointmentRepository;
import com.medichannel.repository.ConsultationRepository;
import com.medichannel.security.MedicalPrivacyGuard;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.UUID;

@Service
public class ConsultationService {

    private final ConsultationRepository consultationRepository;
    private final AppointmentRepository appointmentRepository;
    private final MedicalPrivacyGuard medicalPrivacyGuard;
    private final AuditService auditService;
    private final ApplicationEventPublisher eventPublisher;

    public ConsultationService(
            ConsultationRepository consultationRepository,
            AppointmentRepository appointmentRepository,
            MedicalPrivacyGuard medicalPrivacyGuard,
            AuditService auditService,
            ApplicationEventPublisher eventPublisher
    ) {
        this.consultationRepository = consultationRepository;
        this.appointmentRepository = appointmentRepository;
        this.medicalPrivacyGuard = medicalPrivacyGuard;
        this.auditService = auditService;
        this.eventPublisher = eventPublisher;
    }

    @Transactional
    public ConsultationResponse getByAppointmentId(UUID appointmentId, UserAccount actor, String ipAddress) {
        Appointment appointment = loadAppointment(appointmentId);
        enforceClinicalReadAccess(actor, appointment);

        Consultation consultation = consultationRepository.findByAppointmentId(appointmentId)
                .orElseGet(() -> openIfDoctorInConsultation(actor, appointment));

        auditService.record(
                actor,
                AuditAction.CLINICAL_RECORD_OPENED,
                "Consultation",
                consultation.getId(),
                ipAddress
        );

        return toResponse(consultation, appointment);
    }

    @Transactional
    public ConsultationResponse saveNotes(
            UUID appointmentId,
            ConsultationUpsertRequest request,
            UserAccount actor
    ) {
        Appointment appointment = loadAppointment(appointmentId);
        enforceTreatingDoctorWriteAccess(actor, appointment);

        Consultation consultation = consultationRepository.findByAppointmentId(appointmentId)
                .orElseGet(() -> openIfDoctorInConsultation(actor, appointment));

        if (consultation.isReadOnly()) {
            throw new ApiException(HttpStatus.CONFLICT, "Consultation has ended and is now read-only");
        }

        applyClinicalFields(consultation, request);
        Consultation saved = consultationRepository.save(consultation);
        return toResponse(saved, appointment);
    }

    @Transactional
    public ConsultationResponse endConsultation(
            UUID appointmentId,
            ConsultationUpsertRequest request,
            UserAccount actor
    ) {
        Appointment appointment = loadAppointment(appointmentId);
        enforceTreatingDoctorWriteAccess(actor, appointment);

        Consultation consultation = consultationRepository.findByAppointmentId(appointmentId)
                .orElseGet(() -> openIfDoctorInConsultation(actor, appointment));

        if (consultation.isReadOnly()) {
            throw new ApiException(HttpStatus.CONFLICT, "Consultation is already ended and read-only");
        }

        if (request != null) {
            applyClinicalFields(consultation, request);
        }

        if (consultation.getDiagnosis() == null || consultation.getDiagnosis().isBlank()) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Diagnosis summary is required before ending the consultation"
            );
        }

        consultation.setReadOnly(true);
        consultation.setEndedAt(Instant.now());
        Consultation savedConsultation = consultationRepository.save(consultation);

        if (appointment.getStatus() == AppointmentStatus.IN_CONSULTATION) {
            appointment.setStatus(AppointmentStatus.COMPLETED);
            appointmentRepository.save(appointment);

            ChannelSession session = appointment.getSession();
            eventPublisher.publishEvent(new QueueUpdatedEvent(
                    session.getId(),
                    QueueUpdatedEvent.ActionType.PATIENT_COMPLETED,
                    session.getStatus(),
                    session.getSessionType(),
                    session.getNowServing(),
                    appointment.getId(),
                    appointment.getStatus(),
                    appointment.getPatient().getUser().getId(),
                    null
            ));
        }

        return toResponse(savedConsultation, appointment);
    }

    // ==================== HELPERS ====================

    private Appointment loadAppointment(UUID appointmentId) {
        return appointmentRepository.findWithDetailsById(appointmentId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Appointment not found"));
    }

    private void enforceClinicalReadAccess(UserAccount actor, Appointment appointment) {
        UUID patientUserId = appointment.getPatient().getUser().getId();
        UUID doctorUserId = appointment.getSession().getDoctor().getUser().getId();
        medicalPrivacyGuard.assertCanReadClinical(actor, patientUserId, doctorUserId);
    }

    private void enforceTreatingDoctorWriteAccess(UserAccount actor, Appointment appointment) {
        enforceClinicalReadAccess(actor, appointment);
        if (actor.getRole() != Role.DOCTOR) {
            throw new AccessDeniedException("Only the treating doctor can author consultation notes");
        }
    }

    /**
     * BR-09: Consultation opens only when the doctor has started the appointment (IN_CONSULTATION).
     */
    private Consultation openIfDoctorInConsultation(UserAccount actor, Appointment appointment) {
        if (actor.getRole() == Role.DOCTOR && appointment.getStatus() == AppointmentStatus.IN_CONSULTATION) {
            Consultation consultation = new Consultation();
            consultation.setAppointment(appointment);
            consultation.setDoctor(appointment.getSession().getDoctor());
            consultation.setReadOnly(false);
            consultation.setStartedAt(Instant.now());
            return consultationRepository.save(consultation);
        }
        throw new ApiException(HttpStatus.NOT_FOUND, "Consultation has not been started by the doctor yet");
    }

    private void applyClinicalFields(Consultation consultation, ConsultationUpsertRequest request) {
        consultation.setDiagnosis(trimToNull(request.diagnosis()));
        consultation.setAdvice(trimToNull(request.advice()));
        consultation.setPrescription(trimToNull(request.prescription()));
    }

    private String trimToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private ConsultationResponse toResponse(Consultation consultation, Appointment appointment) {
        ChannelSession session = appointment.getSession();
        Doctor doctor = session.getDoctor();
        return new ConsultationResponse(
                consultation.getId(),
                appointment.getId(),
                appointment.getAppointmentNumber(),
                appointment.getBookingReference(),
                appointment.getStatus(),
                session.getSessionType(),
                session.getSessionDate(),
                session.getStartTime(),
                session.getRoom() == null ? null : session.getRoom().getName(),
                doctor.getId(),
                doctor.getUser().getFullName(),
                doctor.getSlmcNumber(),
                doctor.getQualifications(),
                doctor.getSpecialisation().getName(),
                appointment.getPatient().getId(),
                appointment.getPatient().getUser().getFullName(),
                appointment.getReasonForVisit(),
                consultation.getDiagnosis(),
                consultation.getAdvice(),
                consultation.getPrescription(),
                consultation.isReadOnly(),
                consultation.getStartedAt(),
                consultation.getEndedAt(),
                consultation.getUpdatedAt()
        );
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/service/DoctorWorkspaceService.java
================================================================================

package com.medichannel.service;

import com.medichannel.dto.doctor.DoctorSessionDto;
import com.medichannel.dto.doctor.DoctorSessionQueueDto;
import com.medichannel.dto.doctor.QueueAppointmentDto;
import com.medichannel.entity.Appointment;
import com.medichannel.entity.ChannelSession;
import com.medichannel.entity.Consultation;
import com.medichannel.entity.Doctor;
import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;
import com.medichannel.event.QueueUpdatedEvent;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.AppointmentRepository;
import com.medichannel.repository.ChannelSessionRepository;
import com.medichannel.repository.ConsultationRepository;
import com.medichannel.repository.DoctorRepository;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class DoctorWorkspaceService {

    private final DoctorRepository doctorRepository;
    private final ChannelSessionRepository sessionRepository;
    private final AppointmentRepository appointmentRepository;
    private final ConsultationRepository consultationRepository;
    private final ApplicationEventPublisher eventPublisher;

    public DoctorWorkspaceService(
            DoctorRepository doctorRepository,
            ChannelSessionRepository sessionRepository,
            AppointmentRepository appointmentRepository,
            ConsultationRepository consultationRepository,
            ApplicationEventPublisher eventPublisher
    ) {
        this.doctorRepository = doctorRepository;
        this.sessionRepository = sessionRepository;
        this.appointmentRepository = appointmentRepository;
        this.consultationRepository = consultationRepository;
        this.eventPublisher = eventPublisher;
    }

    @Transactional(readOnly = true)
    public List<DoctorSessionDto> listMySessions(UUID doctorUserId, LocalDate date, boolean all) {
        Doctor doctor = resolveDoctorByUserId(doctorUserId);

        List<ChannelSession> sessions;
        if (all) {
            sessions = sessionRepository.findByDoctorIdOrderBySessionDateDescStartTimeAsc(doctor.getId());
        } else {
            LocalDate targetDate = date != null ? date : LocalDate.now(ChannelSessionService.COLOMBO_ZONE);
            sessions = sessionRepository.findByDoctorIdAndSessionDateOrderByStartTimeAsc(doctor.getId(), targetDate);
        }

        return sessions.stream()
                .map(session -> toDoctorSessionDto(session, appointmentRepository.findQueueBySessionId(session.getId())))
                .toList();
    }

    @Transactional(readOnly = true)
    public DoctorSessionQueueDto getSessionQueue(UUID doctorUserId, UUID sessionId) {
        ChannelSession session = loadOwnedSession(doctorUserId, sessionId);
        return buildQueueResponse(session);
    }

    @CacheEvict(value = {"publicDoctors", "publicSpecialisations"}, allEntries = true)
    @Transactional
    public DoctorSessionQueueDto startSession(UUID doctorUserId, UUID sessionId) {
        ChannelSession session = loadOwnedSession(doctorUserId, sessionId);

        if (session.getStatus() != SessionStatus.SCHEDULED && session.getStatus() != SessionStatus.OPEN) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Only SCHEDULED or OPEN sessions can be started (current status: " + session.getStatus() + ")"
            );
        }

        session.setStatus(SessionStatus.IN_PROGRESS);
        ChannelSession saved = sessionRepository.save(session);

        eventPublisher.publishEvent(new QueueUpdatedEvent(
                saved.getId(),
                QueueUpdatedEvent.ActionType.SESSION_STARTED,
                saved.getStatus(),
                saved.getSessionType(),
                saved.getNowServing(),
                null,
                null,
                null,
                null
        ));

        return buildQueueResponse(saved);
    }

    @Transactional
    public DoctorSessionQueueDto callNextPatient(UUID doctorUserId, UUID sessionId) {
        ChannelSession session = loadOwnedSession(doctorUserId, sessionId);
        ensureSessionInProgress(session);

        List<Appointment> queue = appointmentRepository.findQueueBySessionId(session.getId());
        ensureNoActiveConsultation(queue);

        AppointmentStatus requiredStatus = requiredReadyStatus(session.getSessionType());
        Appointment next = queue.stream()
                .filter(a -> a.getStatus() == requiredStatus)
                .findFirst()
                .orElseThrow(() -> new ApiException(
                        HttpStatus.CONFLICT,
                        session.getSessionType() == SessionType.PHYSICAL
                                ? "No arrived patients waiting in the queue"
                                : "No booked patients waiting for online consultation"
                ));

        return activatePatientConsultation(session, next, queue);
    }

    @Transactional
    public DoctorSessionQueueDto callAppointment(UUID doctorUserId, UUID sessionId, UUID appointmentId) {
        ChannelSession session = loadOwnedSession(doctorUserId, sessionId);
        ensureSessionInProgress(session);

        List<Appointment> queue = appointmentRepository.findQueueBySessionId(session.getId());
        ensureNoActiveConsultation(queue);

        Appointment target = queue.stream()
                .filter(a -> a.getId().equals(appointmentId))
                .findFirst()
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Appointment not found in this session"));

        AppointmentStatus requiredStatus = requiredReadyStatus(session.getSessionType());
        if (target.getStatus() != requiredStatus) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    session.getSessionType() == SessionType.PHYSICAL
                            ? "Physical appointments must be marked ARRIVED at reception before being called"
                            : "Online appointments must be in BOOKED status to start consultation"
            );
        }

        return activatePatientConsultation(session, target, queue);
    }

    @Transactional
    public DoctorSessionQueueDto markCompleted(UUID doctorUserId, UUID sessionId, UUID appointmentId) {
        ChannelSession session = loadOwnedSession(doctorUserId, sessionId);
        ensureSessionInProgress(session);

        Appointment appointment = loadSessionAppointment(session, appointmentId);
        if (appointment.getStatus() != AppointmentStatus.IN_CONSULTATION) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Only a patient currently IN_CONSULTATION can be marked COMPLETED"
            );
        }

        appointment.setStatus(AppointmentStatus.COMPLETED);
        appointmentRepository.save(appointment);

        lockConsultationIfPresent(appointment.getId());

        eventPublisher.publishEvent(new QueueUpdatedEvent(
                session.getId(),
                QueueUpdatedEvent.ActionType.PATIENT_COMPLETED,
                session.getStatus(),
                session.getSessionType(),
                session.getNowServing(),
                appointment.getId(),
                appointment.getStatus(),
                extractPatientUserId(appointment),
                null
        ));

        return buildQueueResponse(session);
    }

    @Transactional
    public DoctorSessionQueueDto markNoShow(UUID doctorUserId, UUID sessionId, UUID appointmentId) {
        ChannelSession session = loadOwnedSession(doctorUserId, sessionId);
        ensureSessionInProgress(session);

        Appointment appointment = loadSessionAppointment(session, appointmentId);
        if (appointment.getStatus() != AppointmentStatus.BOOKED
                && appointment.getStatus() != AppointmentStatus.ARRIVED
                && appointment.getStatus() != AppointmentStatus.IN_CONSULTATION) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Cannot mark appointment as NO_SHOW from status " + appointment.getStatus()
            );
        }

        appointment.setStatus(AppointmentStatus.NO_SHOW);
        appointmentRepository.save(appointment);

        lockConsultationIfPresent(appointment.getId());

        eventPublisher.publishEvent(new QueueUpdatedEvent(
                session.getId(),
                QueueUpdatedEvent.ActionType.PATIENT_NO_SHOW,
                session.getStatus(),
                session.getSessionType(),
                session.getNowServing(),
                appointment.getId(),
                appointment.getStatus(),
                extractPatientUserId(appointment),
                null
        ));

        return buildQueueResponse(session);
    }

    @CacheEvict(value = {"publicDoctors", "publicSpecialisations"}, allEntries = true)
    @Transactional
    public DoctorSessionQueueDto endSession(UUID doctorUserId, UUID sessionId) {
        ChannelSession session = loadOwnedSession(doctorUserId, sessionId);
        ensureSessionInProgress(session);

        List<Appointment> queue = appointmentRepository.findQueueBySessionId(session.getId());
        boolean hasInConsultation = queue.stream()
                .anyMatch(a -> a.getStatus() == AppointmentStatus.IN_CONSULTATION);
        if (hasInConsultation) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "Please mark the current patient COMPLETED or NO_SHOW before ending the session"
            );
        }

        session.setStatus(SessionStatus.COMPLETED);
        ChannelSession saved = sessionRepository.save(session);

        eventPublisher.publishEvent(new QueueUpdatedEvent(
                saved.getId(),
                QueueUpdatedEvent.ActionType.SESSION_ENDED,
                saved.getStatus(),
                saved.getSessionType(),
                saved.getNowServing(),
                null,
                null,
                null,
                null
        ));

        return buildQueueResponse(saved);
    }

    // ==================== HELPERS ====================

    private DoctorSessionQueueDto activatePatientConsultation(
            ChannelSession session,
            Appointment target,
            List<Appointment> queue
    ) {
        target.setStatus(AppointmentStatus.IN_CONSULTATION);
        appointmentRepository.save(target);

        session.setNowServing(target.getAppointmentNumber());
        ChannelSession savedSession = sessionRepository.save(session);

        // BR-09: Open consultation record when the doctor starts this appointment
        if (consultationRepository.findByAppointmentId(target.getId()).isEmpty()) {
            Consultation consultation = new Consultation();
            consultation.setAppointment(target);
            consultation.setDoctor(session.getDoctor());
            consultation.setReadOnly(false);
            consultation.setStartedAt(Instant.now());
            consultationRepository.save(consultation);
        }

        int threeAwayNumber = target.getAppointmentNumber() + 3;
        UUID threeAwayUserId = queue.stream()
                .filter(a -> a.getAppointmentNumber() == threeAwayNumber)
                .filter(a -> a.getStatus() == AppointmentStatus.BOOKED || a.getStatus() == AppointmentStatus.ARRIVED)
                .map(this::extractPatientUserId)
                .findFirst()
                .orElse(null);

        eventPublisher.publishEvent(new QueueUpdatedEvent(
                savedSession.getId(),
                QueueUpdatedEvent.ActionType.PATIENT_CALLED,
                savedSession.getStatus(),
                savedSession.getSessionType(),
                savedSession.getNowServing(),
                target.getId(),
                target.getStatus(),
                extractPatientUserId(target),
                threeAwayUserId
        ));

        return buildQueueResponse(savedSession);
    }

    private void lockConsultationIfPresent(UUID appointmentId) {
        consultationRepository.findByAppointmentId(appointmentId).ifPresent(consultation -> {
            if (!consultation.isReadOnly()) {
                consultation.setReadOnly(true);
                consultation.setEndedAt(Instant.now());
                consultationRepository.save(consultation);
            }
        });
    }

    private Doctor resolveDoctorByUserId(UUID userId) {
        return doctorRepository.findWithDetailsByUserId(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Doctor profile not found for this account"));
    }

    private ChannelSession loadOwnedSession(UUID doctorUserId, UUID sessionId) {
        ChannelSession session = sessionRepository.findWithDetailsById(sessionId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Session not found"));
        if (!session.getDoctor().getUser().getId().equals(doctorUserId)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "You can only access and manage your own sessions");
        }
        return session;
    }

    private Appointment loadSessionAppointment(ChannelSession session, UUID appointmentId) {
        Appointment appointment = appointmentRepository.findWithDetailsById(appointmentId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Appointment not found"));
        if (!appointment.getSession().getId().equals(session.getId())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Appointment does not belong to this session");
        }
        return appointment;
    }

    private void ensureSessionInProgress(ChannelSession session) {
        if (session.getStatus() != SessionStatus.IN_PROGRESS) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Session must be IN_PROGRESS to perform queue actions (current status: " + session.getStatus() + ")"
            );
        }
    }

    private void ensureNoActiveConsultation(List<Appointment> queue) {
        boolean alreadyInConsultation = queue.stream()
                .anyMatch(a -> a.getStatus() == AppointmentStatus.IN_CONSULTATION);
        if (alreadyInConsultation) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "Another patient is already IN_CONSULTATION; mark them COMPLETED or NO_SHOW first"
            );
        }
    }

    private AppointmentStatus requiredReadyStatus(SessionType type) {
        return type == SessionType.PHYSICAL ? AppointmentStatus.ARRIVED : AppointmentStatus.BOOKED;
    }

    private UUID extractPatientUserId(Appointment appointment) {
        if (appointment.getPatient() == null || appointment.getPatient().getUser() == null) {
            return null;
        }
        return appointment.getPatient().getUser().getId();
    }

    private DoctorSessionQueueDto buildQueueResponse(ChannelSession session) {
        List<Appointment> queue = appointmentRepository.findQueueBySessionId(session.getId());
        List<UUID> appointmentIds = queue.stream().map(Appointment::getId).toList();

        Map<UUID, Consultation> consultationByAppointment = appointmentIds.isEmpty()
                ? Map.of()
                : consultationRepository.findByAppointmentIdIn(appointmentIds).stream()
                        .collect(Collectors.toMap(c -> c.getAppointment().getId(), Function.identity()));

        List<QueueAppointmentDto> items = queue.stream()
                .map(a -> {
                    Consultation consultation = consultationByAppointment.get(a.getId());
                    return new QueueAppointmentDto(
                            a.getId(),
                            a.getAppointmentNumber(),
                            a.getBookingReference(),
                            a.getPatient().getId(),
                            a.getPatient().getUser().getFullName(),
                            a.getAppointmentType(),
                            a.getStatus(),
                            a.getPaymentStatus(),
                            a.getEstimatedTime(),
                            a.getReasonForVisit(),
                            consultation != null,
                            consultation != null && consultation.isReadOnly()
                    );
                })
                .toList();

        return new DoctorSessionQueueDto(toDoctorSessionDto(session, queue), items);
    }

    private DoctorSessionDto toDoctorSessionDto(ChannelSession session, List<Appointment> queue) {
        int activeBookings = 0;
        int arrivedCount = 0;
        int completedCount = 0;
        int noShowCount = 0;
        UUID currentAppointmentId = null;

        for (Appointment a : queue) {
            if (a.getStatus() != AppointmentStatus.CANCELLED) {
                activeBookings++;
            }
            if (a.getStatus() == AppointmentStatus.ARRIVED) {
                arrivedCount++;
            } else if (a.getStatus() == AppointmentStatus.COMPLETED) {
                completedCount++;
            } else if (a.getStatus() == AppointmentStatus.NO_SHOW) {
                noShowCount++;
            } else if (a.getStatus() == AppointmentStatus.IN_CONSULTATION) {
                currentAppointmentId = a.getId();
            }
        }

        return new DoctorSessionDto(
                session.getId(),
                session.getSessionDate(),
                session.getStartTime(),
                session.getEndTime(),
                session.getSessionType(),
                session.getRoom() == null ? null : session.getRoom().getName(),
                session.getRoom() == null ? null : session.getRoom().getLocation(),
                session.getMaxPatients(),
                session.getMinutesPerPatient(),
                session.getFee(),
                session.getDelayMinutes(),
                session.getStatus(),
                session.getNowServing(),
                activeBookings,
                arrivedCount,
                completedCount,
                noShowCount,
                currentAppointmentId
        );
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/service/ManagerCatalogService.java
================================================================================

package com.medichannel.service;

import com.medichannel.dto.common.PageResponse;
import com.medichannel.dto.manager.DoctorCreateRequest;
import com.medichannel.dto.manager.DoctorResponse;
import com.medichannel.dto.manager.DoctorUpdateRequest;
import com.medichannel.dto.manager.DoctorUserOptionDto;
import com.medichannel.dto.manager.RoomRequest;
import com.medichannel.dto.manager.RoomResponse;
import com.medichannel.dto.manager.SpecialisationRequest;
import com.medichannel.dto.manager.SpecialisationResponse;
import com.medichannel.entity.Doctor;
import com.medichannel.entity.Room;
import com.medichannel.entity.Specialisation;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.Role;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.DoctorRepository;
import com.medichannel.repository.RoomRepository;
import com.medichannel.repository.SpecialisationRepository;
import com.medichannel.repository.UserAccountRepository;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.UUID;

@Service
public class ManagerCatalogService {

    private final SpecialisationRepository specialisationRepository;
    private final RoomRepository roomRepository;
    private final DoctorRepository doctorRepository;
    private final UserAccountRepository userAccountRepository;

    public ManagerCatalogService(
            SpecialisationRepository specialisationRepository,
            RoomRepository roomRepository,
            DoctorRepository doctorRepository,
            UserAccountRepository userAccountRepository
    ) {
        this.specialisationRepository = specialisationRepository;
        this.roomRepository = roomRepository;
        this.doctorRepository = doctorRepository;
        this.userAccountRepository = userAccountRepository;
    }

    // ==================== SPECIALISATIONS ====================

    @Transactional(readOnly = true)
    public PageResponse<SpecialisationResponse> listSpecialisations(String search, int page, int size) {
        Pageable pageable = PageRequest.of(
                Math.max(page, 0),
                clampPageSize(size),
                Sort.by(Sort.Direction.ASC, "name")
        );
        Page<Specialisation> result = (search == null || search.isBlank())
                ? specialisationRepository.findAll(pageable)
                : specialisationRepository.findByNameContainingIgnoreCase(search.trim(), pageable);
        return PageResponse.from(result.map(this::toSpecialisationResponse));
    }

    @Transactional(readOnly = true)
    public List<SpecialisationResponse> listActiveSpecialisations() {
        return specialisationRepository.findByActiveTrueOrderByNameAsc().stream()
                .map(this::toSpecialisationResponse)
                .toList();
    }

    @CacheEvict(value = {"publicSpecialisations", "publicDoctors"}, allEntries = true)
    @Transactional
    public SpecialisationResponse createSpecialisation(SpecialisationRequest request) {
        String name = request.name().trim();
        if (specialisationRepository.findByNameIgnoreCase(name).isPresent()) {
            throw new ApiException(HttpStatus.CONFLICT, "A specialisation with this name already exists");
        }
        Specialisation specialisation = new Specialisation();
        specialisation.setName(name);
        specialisation.setDescription(trimToNull(request.description()));
        specialisation.setActive(true);
        return toSpecialisationResponse(specialisationRepository.save(specialisation));
    }

    @CacheEvict(value = {"publicSpecialisations", "publicDoctors"}, allEntries = true)
    @Transactional
    public SpecialisationResponse updateSpecialisation(UUID id, SpecialisationRequest request) {
        Specialisation specialisation = specialisationRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Specialisation not found"));
        String name = request.name().trim();
        if (specialisationRepository.existsByNameIgnoreCaseAndIdNot(name, id)) {
            throw new ApiException(HttpStatus.CONFLICT, "A specialisation with this name already exists");
        }
        specialisation.setName(name);
        specialisation.setDescription(trimToNull(request.description()));
        return toSpecialisationResponse(specialisationRepository.save(specialisation));
    }

    @CacheEvict(value = {"publicSpecialisations", "publicDoctors"}, allEntries = true)
    @Transactional
    public SpecialisationResponse updateSpecialisationStatus(UUID id, boolean active) {
        Specialisation specialisation = specialisationRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Specialisation not found"));
        specialisation.setActive(active);
        return toSpecialisationResponse(specialisationRepository.save(specialisation));
    }

    // ==================== ROOMS ====================

    @Transactional(readOnly = true)
    public PageResponse<RoomResponse> listRooms(String search, int page, int size) {
        Pageable pageable = PageRequest.of(
                Math.max(page, 0),
                clampPageSize(size),
                Sort.by(Sort.Direction.ASC, "name")
        );
        Page<Room> result = (search == null || search.isBlank())
                ? roomRepository.findAll(pageable)
                : roomRepository.findByNameContainingIgnoreCase(search.trim(), pageable);
        return PageResponse.from(result.map(this::toRoomResponse));
    }

    @Transactional(readOnly = true)
    public List<RoomResponse> listActiveRooms() {
        return roomRepository.findByActiveTrueOrderByNameAsc().stream()
                .map(this::toRoomResponse)
                .toList();
    }

    @Transactional
    public RoomResponse createRoom(RoomRequest request) {
        String name = request.name().trim();
        if (roomRepository.findByNameIgnoreCase(name).isPresent()) {
            throw new ApiException(HttpStatus.CONFLICT, "A room with this name already exists");
        }
        Room room = new Room();
        room.setName(name);
        room.setLocation(trimToNull(request.location()));
        room.setActive(true);
        return toRoomResponse(roomRepository.save(room));
    }

    @Transactional
    public RoomResponse updateRoom(UUID id, RoomRequest request) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Room not found"));
        String name = request.name().trim();
        if (roomRepository.existsByNameIgnoreCaseAndIdNot(name, id)) {
            throw new ApiException(HttpStatus.CONFLICT, "A room with this name already exists");
        }
        room.setName(name);
        room.setLocation(trimToNull(request.location()));
        return toRoomResponse(roomRepository.save(room));
    }

    @Transactional
    public RoomResponse updateRoomStatus(UUID id, boolean active) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Room not found"));
        room.setActive(active);
        return toRoomResponse(roomRepository.save(room));
    }

    // ==================== DOCTORS ====================

    @Transactional(readOnly = true)
    public PageResponse<DoctorResponse> listDoctors(
            String search,
            UUID specialisationId,
            Boolean active,
            int page,
            int size
    ) {
        String needle = (search == null || search.isBlank()) ? null : search.trim().toLowerCase(Locale.ROOT);
        List<DoctorResponse> filtered = doctorRepository.findAllByOrderByCreatedAtDesc().stream()
                .filter(d -> specialisationId == null || d.getSpecialisation().getId().equals(specialisationId))
                .filter(d -> active == null || d.isActive() == active)
                .map(this::toDoctorResponse)
                .filter(d -> needle == null
                        || containsIgnoreCase(d.fullName(), needle)
                        || containsIgnoreCase(d.slmcNumber(), needle)
                        || containsIgnoreCase(d.specialisationName(), needle))
                .toList();

        int safePage = Math.max(page, 0);
        int safeSize = clampPageSize(size);
        int total = filtered.size();
        int fromIndex = Math.min(safePage * safeSize, total);
        int toIndex = Math.min(fromIndex + safeSize, total);
        int totalPages = total == 0 ? 0 : (int) Math.ceil((double) total / safeSize);

        return new PageResponse<>(
                List.copyOf(filtered.subList(fromIndex, toIndex)),
                safePage,
                safeSize,
                total,
                totalPages
        );
    }

    @Transactional(readOnly = true)
    public DoctorResponse getDoctor(UUID id) {
        Doctor doctor = doctorRepository.findWithDetailsById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Doctor profile not found"));
        return toDoctorResponse(doctor);
    }

    @Transactional(readOnly = true)
    public List<DoctorUserOptionDto> listUnassignedDoctorUsers() {
        return doctorRepository.findUnassignedDoctorUsers().stream()
                .map(u -> new DoctorUserOptionDto(u.getId(), u.getFullName(), u.getEmail()))
                .sorted(Comparator.comparing(DoctorUserOptionDto::fullName, String.CASE_INSENSITIVE_ORDER))
                .toList();
    }

    @CacheEvict(value = {"publicDoctors", "publicSpecialisations"}, allEntries = true)
    @Transactional
    public DoctorResponse createDoctor(DoctorCreateRequest request) {
        UserAccount user = userAccountRepository.findById(request.userId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Doctor user account not found"));

        if (user.getRole() != Role.DOCTOR) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Selected user account does not have the DOCTOR role");
        }
        if (doctorRepository.existsByUserId(user.getId())) {
            throw new ApiException(HttpStatus.CONFLICT, "This user account already has a doctor profile");
        }

        Specialisation specialisation = specialisationRepository.findById(request.specialisationId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Specialisation not found"));
        if (!specialisation.isActive()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Cannot assign an inactive specialisation");
        }

        String normalizedSlmc = normalizeSlmc(request.slmcNumber());
        if (doctorRepository.findBySlmcNumberIgnoreCase(normalizedSlmc).isPresent()) {
            throw new ApiException(HttpStatus.CONFLICT, "A doctor with this SLMC registration number already exists");
        }

        user.setFullName(request.fullName().trim());
        userAccountRepository.save(user);

        Doctor doctor = new Doctor();
        doctor.setUser(user);
        doctor.setSpecialisation(specialisation);
        doctor.setSlmcNumber(normalizedSlmc);
        doctor.setQualifications(request.qualifications().trim());
        doctor.setConsultationFee(request.consultationFee());
        doctor.setBio(trimToNull(request.bio()));
        doctor.setActive(true);

        return toDoctorResponse(doctorRepository.save(doctor));
    }

    @CacheEvict(value = {"publicDoctors", "publicSpecialisations"}, allEntries = true)
    @Transactional
    public DoctorResponse updateDoctor(UUID id, DoctorUpdateRequest request) {
        Doctor doctor = doctorRepository.findWithDetailsById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Doctor profile not found"));

        Specialisation specialisation = specialisationRepository.findById(request.specialisationId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Specialisation not found"));
        boolean specialisationChanged = !specialisation.getId().equals(doctor.getSpecialisation().getId());
        if (specialisationChanged && !specialisation.isActive()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Cannot assign an inactive specialisation");
        }

        String normalizedSlmc = normalizeSlmc(request.slmcNumber());
        if (doctorRepository.existsBySlmcNumberIgnoreCaseAndIdNot(normalizedSlmc, id)) {
            throw new ApiException(HttpStatus.CONFLICT, "A doctor with this SLMC registration number already exists");
        }

        UserAccount user = doctor.getUser();
        user.setFullName(request.fullName().trim());
        userAccountRepository.save(user);

        doctor.setSpecialisation(specialisation);
        doctor.setSlmcNumber(normalizedSlmc);
        doctor.setQualifications(request.qualifications().trim());
        doctor.setConsultationFee(request.consultationFee());
        doctor.setBio(trimToNull(request.bio()));

        return toDoctorResponse(doctorRepository.save(doctor));
    }

    @CacheEvict(value = {"publicDoctors", "publicSpecialisations"}, allEntries = true)
    @Transactional
    public DoctorResponse updateDoctorStatus(UUID id, boolean active) {
        Doctor doctor = doctorRepository.findWithDetailsById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Doctor profile not found"));
        doctor.setActive(active);
        return toDoctorResponse(doctorRepository.save(doctor));
    }

    // ==================== HELPERS ====================

    private String normalizeSlmc(String raw) {
        String upper = raw.trim().toUpperCase(Locale.ROOT).replace(" ", "-");
        if (upper.startsWith("SLMC-")) {
            return upper;
        }
        if (upper.startsWith("SLMC")) {
            return "SLMC-" + upper.substring(4);
        }
        return "SLMC-" + upper;
    }

    private int clampPageSize(int size) {
        return Math.min(Math.max(size, 1), 100);
    }

    private String trimToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private boolean containsIgnoreCase(String value, String lowerNeedle) {
        return value != null && value.toLowerCase(Locale.ROOT).contains(lowerNeedle);
    }

    private SpecialisationResponse toSpecialisationResponse(Specialisation s) {
        return new SpecialisationResponse(
                s.getId(),
                s.getName(),
                s.getDescription(),
                s.isActive(),
                s.getCreatedAt(),
                s.getUpdatedAt()
        );
    }

    private RoomResponse toRoomResponse(Room r) {
        return new RoomResponse(
                r.getId(),
                r.getName(),
                r.getLocation(),
                r.isActive(),
                r.getCreatedAt(),
                r.getUpdatedAt()
        );
    }

    private DoctorResponse toDoctorResponse(Doctor d) {
        return new DoctorResponse(
                d.getId(),
                d.getUser().getId(),
                d.getUser().getFullName(),
                d.getUser().getEmail(),
                d.getSpecialisation().getId(),
                d.getSpecialisation().getName(),
                d.getSlmcNumber(),
                d.getQualifications(),
                d.getConsultationFee(),
                d.getBio(),
                d.isActive(),
                d.getCreatedAt(),
                d.getUpdatedAt()
        );
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/service/PublicCatalogService.java
================================================================================

package com.medichannel.service;

import com.medichannel.dto.catalog.NoticeDto;
import com.medichannel.dto.catalog.PublicDoctorDto;
import com.medichannel.dto.catalog.SpecialisationDto;
import com.medichannel.repository.NoticeRepository;
import com.medichannel.repository.SpecialisationRepository;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;
import java.util.UUID;

@Service
public class PublicCatalogService {

    private final SpecialisationRepository specialisationRepository;
    private final NoticeRepository noticeRepository;
    private final PublicDoctorCatalogCache doctorCatalogCache;

    public PublicCatalogService(
            SpecialisationRepository specialisationRepository,
            NoticeRepository noticeRepository,
            PublicDoctorCatalogCache doctorCatalogCache
    ) {
        this.specialisationRepository = specialisationRepository;
        this.noticeRepository = noticeRepository;
        this.doctorCatalogCache = doctorCatalogCache;
    }

    @Cacheable("publicSpecialisations")
    @Transactional(readOnly = true)
    public List<SpecialisationDto> listSpecialisations() {
        return specialisationRepository.findByActiveTrueOrderByNameAsc().stream()
                .map(item -> new SpecialisationDto(item.getId(), item.getName(), item.getDescription()))
                .toList();
    }

    public List<PublicDoctorDto> listDoctors(UUID specialisationId) {
        return doctorCatalogCache.getPublicDoctors(specialisationId);
    }

    public List<PublicDoctorDto> searchDoctors(UUID specialisationId, String name) {
        List<PublicDoctorDto> doctors = doctorCatalogCache.getPublicDoctors(specialisationId);
        if (name == null || name.isBlank()) {
            return doctors;
        }
        String needle = name.trim().toLowerCase(Locale.ROOT);
        return doctors.stream()
                .filter(doctor -> doctor.fullName().toLowerCase(Locale.ROOT).contains(needle))
                .toList();
    }

    @Transactional(readOnly = true)
    public List<NoticeDto> listNotices() {
        return noticeRepository.findByPublishedTrueOrderByPublishedAtDesc().stream()
                .map(notice -> new NoticeDto(notice.getId(), notice.getTitle(), notice.getBody(), notice.getPublishedAt()))
                .toList();
    }

    /**
     * Evicts cached doctor and specialisation catalog data.
     * Callable by other beans (e.g. Member 2 doctor/session services).
     * Delegates to {@link PublicDoctorCatalogCache#evictPublicCatalog()} across bean boundary
     * so Spring's AOP cache proxy processes the @CacheEvict annotation.
     */
    public void evictPublicCatalog() {
        doctorCatalogCache.evictPublicCatalog();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/service/PublicDoctorCatalogCache.java
================================================================================

package com.medichannel.service;

import com.medichannel.dto.catalog.PublicDoctorDto;
import com.medichannel.repository.DoctorRepository;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

/**
 * Spring component managing cached public doctor catalog queries.
 * Separated from {@link PublicCatalogService} so that method invocations
 * pass through Spring's AOP proxy and properly trigger @Cacheable and @CacheEvict.
 */
@Component
public class PublicDoctorCatalogCache {

    private final DoctorRepository doctorRepository;

    public PublicDoctorCatalogCache(DoctorRepository doctorRepository) {
        this.doctorRepository = doctorRepository;
    }

    /**
     * Retrieves doctors for a given specialisation, caching the result in "publicDoctors".
     *
     * @param specialisationId specialisation ID, or null for all doctors
     * @return list of public doctor representations
     */
    @Cacheable(value = "publicDoctors", key = "#specialisationId ?: 'all'")
    @Transactional(readOnly = true)
    public List<PublicDoctorDto> getPublicDoctors(UUID specialisationId) {
        return doctorRepository.findPublicCatalog(specialisationId).stream()
                .map(doctor -> new PublicDoctorDto(
                        doctor.getId(),
                        doctor.getUser().getFullName(),
                        doctor.getSpecialisation().getName(),
                        doctor.getSpecialisation().getId(),
                        doctor.getQualifications(),
                        doctor.getConsultationFee(),
                        doctor.getBio()
                ))
                .toList();
    }

    /**
     * Evicts both "publicDoctors" and "publicSpecialisations" caches.
     * Must be invoked from outside this bean so Spring's AOP proxy intercepts the call.
     */
    @CacheEvict(value = {"publicDoctors", "publicSpecialisations"}, allEntries = true)
    public void evictPublicCatalog() {
        // Cache eviction interceptor handled by Spring Cache AOP proxy
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/validation/SlmcNumber.java
================================================================================

package com.medichannel.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Documented
@Constraint(validatedBy = SlmcNumberValidator.class)
@Target({ElementType.FIELD, ElementType.PARAMETER})
@Retention(RetentionPolicy.RUNTIME)
public @interface SlmcNumber {
    String message() default "SLMC number must be 4 to 6 digits (optionally prefixed with SLMC-, e.g., SLMC-12345)";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}


================================================================================
FILE: backend/src/main/java/com/medichannel/validation/SlmcNumberValidator.java
================================================================================

package com.medichannel.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

import java.util.regex.Pattern;

public class SlmcNumberValidator implements ConstraintValidator<SlmcNumber, String> {

    private static final Pattern SLMC_PATTERN = Pattern.compile("^(?i)(SLMC[- ]?)?\\d{4,6}$");

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        return value != null && SLMC_PATTERN.matcher(value.trim()).matches();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/validation/SriLankanNic.java
================================================================================

package com.medichannel.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Documented
@Constraint(validatedBy = SriLankanNicValidator.class)
@Target({ElementType.FIELD, ElementType.PARAMETER})
@Retention(RetentionPolicy.RUNTIME)
public @interface SriLankanNic {
    String message() default "NIC must be 9 digits followed by V or X, or 12 digits";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}


================================================================================
FILE: backend/src/main/java/com/medichannel/validation/SriLankanNicValidator.java
================================================================================

package com.medichannel.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

import java.util.regex.Pattern;

public class SriLankanNicValidator implements ConstraintValidator<SriLankanNic, String> {

    private static final Pattern NIC = Pattern.compile("^(\\d{9}[VXvx]|\\d{12})$");

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        return value != null && NIC.matcher(value.trim()).matches();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/validation/SriLankanPhone.java
================================================================================

package com.medichannel.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Documented
@Constraint(validatedBy = SriLankanPhoneValidator.class)
@Target({ElementType.FIELD, ElementType.PARAMETER})
@Retention(RetentionPolicy.RUNTIME)
public @interface SriLankanPhone {
    String message() default "Phone must match 07XXXXXXXX";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}


================================================================================
FILE: backend/src/main/java/com/medichannel/validation/SriLankanPhoneValidator.java
================================================================================

package com.medichannel.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

import java.util.regex.Pattern;

public class SriLankanPhoneValidator implements ConstraintValidator<SriLankanPhone, String> {

    private static final Pattern PHONE = Pattern.compile("^07\\d{8}$");

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        return value != null && PHONE.matcher(value.trim()).matches();
    }
}


================================================================================
FILE: backend/src/main/java/com/medichannel/validation/StrongPassword.java
================================================================================

package com.medichannel.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Documented
@Constraint(validatedBy = StrongPasswordValidator.class)
@Target({ElementType.FIELD, ElementType.PARAMETER})
@Retention(RetentionPolicy.RUNTIME)
public @interface StrongPassword {
    String message() default "Password must be 8+ characters with a letter, a number and a symbol";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}


================================================================================
FILE: backend/src/main/java/com/medichannel/validation/StrongPasswordValidator.java
================================================================================

package com.medichannel.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

import java.util.regex.Pattern;

public class StrongPasswordValidator implements ConstraintValidator<StrongPassword, String> {

    private static final Pattern PASSWORD = Pattern.compile("^(?=.*[A-Za-z])(?=.*\\d)(?=.*[^A-Za-z0-9]).{8,}$");

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        return value != null && PASSWORD.matcher(value).matches();
    }
}


================================================================================
FILE: backend/src/main/resources/application.yml
================================================================================

spring:
  application:
    name: medichannel-api
  datasource:
    url: ${DATABASE_URL:jdbc:postgresql://localhost:5432/medichannel?sslmode=disable}
    username: ${DATABASE_USERNAME:postgres}
    password: ${DATABASE_PASSWORD}
  jpa:
    open-in-view: false
    hibernate:
      ddl-auto: validate
    properties:
      hibernate:
        jdbc:
          time_zone: Asia/Colombo
        format_sql: false
  jackson:
    default-property-inclusion: non_null
    serialization:
      write-dates-as-timestamps: false
  cache:
    type: caffeine
  sql:
    init:
      mode: never

server:
  port: ${PORT:8080}
  # Render/reverse proxy is the trusted upstream
  forward-headers-strategy: native
  compression:
    enabled: true
    mime-types: application/json,application/xml,text/html,text/xml,text/plain,application/javascript,text/css
    min-response-size: 1024
  error:
    include-message: never
    include-stacktrace: never
    include-binding-errors: never

management:
  endpoints:
    web:
      exposure:
        include: health
  endpoint:
    health:
      show-details: never

medichannel:
  jwt:
    secret: ${JWT_SECRET}
    expiration-ms: ${JWT_EXPIRATION_MS:28800000}
  crypto:
    aes-key: ${AES_256_KEY}
    hmac-key: ${HMAC_SHA256_KEY}
  cors:
    allowed-origin: ${FRONTEND_URL:http://localhost:3000}
  lockout:
    max-attempts: 5
    duration-minutes: 15
  cache:
    public-ttl-seconds: ${PUBLIC_CACHE_TTL_SECONDS:120}
  admin:
    email: ${ADMIN_EMAIL:admin@lankacare.lk}
    password: ${ADMIN_PASSWORD}
    full-name: ${ADMIN_FULL_NAME:System Administrator}
  seed:
    demo: ${SEED_DEMO:false}
    password: ${SEED_PASSWORD:}

logging:
  level:
    root: INFO
    org.springframework.security: WARN
    org.hibernate.SQL: WARN
  pattern:
    console: "%d{ISO8601} [%thread] %-5level %logger{36} - %msg%n"


================================================================================
FILE: backend/src/main/resources/db/schema.sql
================================================================================

-- MediChannel PostgreSQL schema
-- Time zone: Asia/Colombo. Money: NUMERIC. Historical rows are never deleted (BR-11).
-- Encrypted columns store AES-256-GCM ciphertext (random IV per value).
-- email_hmac / nic_hmac store HMAC-SHA256 of the normalised plaintext for lookup.

CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TABLE users (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email_encrypted         TEXT NOT NULL,
    email_hmac              VARCHAR(64) NOT NULL,
    password_hash           VARCHAR(100) NOT NULL,
    role                    VARCHAR(20) NOT NULL,
    full_name_encrypted     TEXT NOT NULL,
    is_active               BOOLEAN NOT NULL DEFAULT TRUE,
    must_change_password    BOOLEAN NOT NULL DEFAULT FALSE,
    failed_login_attempts   INTEGER NOT NULL DEFAULT 0,
    locked_until            TIMESTAMPTZ,
    last_login_at           TIMESTAMPTZ,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_users_role CHECK (role IN ('CUSTOMER', 'DOCTOR', 'MANAGER', 'ADMIN')),
    CONSTRAINT chk_users_failed_attempts CHECK (failed_login_attempts >= 0),
    CONSTRAINT uq_users_email_hmac UNIQUE (email_hmac)
);

CREATE TABLE patients (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id             UUID NOT NULL REFERENCES users (id),
    nic_encrypted       TEXT NOT NULL,
    nic_hmac            VARCHAR(64) NOT NULL,
    date_of_birth_encrypted TEXT NOT NULL,
    gender              VARCHAR(20) NOT NULL,
    phone_encrypted     TEXT NOT NULL,
    address_encrypted   TEXT NOT NULL,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_patients_user UNIQUE (user_id),
    CONSTRAINT uq_patients_nic_hmac UNIQUE (nic_hmac),
    CONSTRAINT chk_patients_gender CHECK (gender IN ('MALE', 'FEMALE', 'OTHER'))
);

CREATE TABLE specialisations (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(80) NOT NULL,
    description     TEXT,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_specialisations_name UNIQUE (name)
);

CREATE TABLE doctors (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id                 UUID NOT NULL REFERENCES users (id),
    specialisation_id       UUID NOT NULL REFERENCES specialisations (id),
    slmc_number             VARCHAR(30) NOT NULL,
    qualifications          TEXT NOT NULL,
    consultation_fee        NUMERIC(12, 2) NOT NULL,
    bio                     TEXT,
    is_active               BOOLEAN NOT NULL DEFAULT TRUE,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_doctors_user UNIQUE (user_id),
    CONSTRAINT uq_doctors_slmc UNIQUE (slmc_number),
    CONSTRAINT chk_doctors_fee CHECK (consultation_fee >= 0)
);

CREATE TABLE rooms (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(40) NOT NULL,
    location        VARCHAR(120),
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_rooms_name UNIQUE (name)
);

CREATE TABLE sessions (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    doctor_id               UUID NOT NULL REFERENCES doctors (id),
    room_id                 UUID REFERENCES rooms (id),
    session_date            DATE NOT NULL,
    start_time              TIME NOT NULL,
    end_time                TIME NOT NULL,
    session_type            VARCHAR(20) NOT NULL,
    max_patients            INTEGER NOT NULL,
    minutes_per_patient     INTEGER NOT NULL,
    fee                     NUMERIC(12, 2) NOT NULL,
    delay_minutes           INTEGER NOT NULL DEFAULT 0,
    status                  VARCHAR(20) NOT NULL DEFAULT 'SCHEDULED',
    now_serving             INTEGER,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_sessions_type CHECK (session_type IN ('PHYSICAL', 'ONLINE')),
    CONSTRAINT chk_sessions_status CHECK (status IN ('SCHEDULED', 'OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED')),
    CONSTRAINT chk_sessions_max_patients CHECK (max_patients BETWEEN 1 AND 60),
    CONSTRAINT chk_sessions_minutes CHECK (minutes_per_patient BETWEEN 5 AND 30),
    CONSTRAINT chk_sessions_fee CHECK (fee >= 0),
    CONSTRAINT chk_sessions_delay CHECK (delay_minutes >= 0),
    CONSTRAINT chk_sessions_time CHECK (end_time > start_time),
    CONSTRAINT chk_sessions_physical_room CHECK (
        (session_type = 'PHYSICAL' AND room_id IS NOT NULL)
        OR (session_type = 'ONLINE' AND room_id IS NULL)
    )
);

ALTER TABLE sessions ADD CONSTRAINT no_overlapping_doctor_sessions
    EXCLUDE USING gist (doctor_id WITH =, tsrange(session_date + start_time, session_date + end_time) WITH &&)
    WHERE (status <> 'CANCELLED');

ALTER TABLE sessions ADD CONSTRAINT no_overlapping_room_sessions
    EXCLUDE USING gist (room_id WITH =, tsrange(session_date + start_time, session_date + end_time) WITH &&)
    WHERE (status <> 'CANCELLED' AND room_id IS NOT NULL);

CREATE TABLE appointments (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id              UUID NOT NULL REFERENCES sessions (id),
    patient_id              UUID NOT NULL REFERENCES patients (id),
    appointment_number      INTEGER NOT NULL,
    appointment_type        VARCHAR(20) NOT NULL,
    reason_encrypted        TEXT NOT NULL,
    status                  VARCHAR(30) NOT NULL DEFAULT 'BOOKED',
    payment_status          VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    payment_method          VARCHAR(20),
    estimated_time          TIME NOT NULL,
    booking_reference       VARCHAR(20) NOT NULL,
    cancelled_at            TIMESTAMPTZ,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_appointments_number UNIQUE (session_id, appointment_number),
    CONSTRAINT uq_appointments_reference UNIQUE (booking_reference),
    CONSTRAINT chk_appointments_number CHECK (appointment_number >= 1),
    CONSTRAINT chk_appointments_type CHECK (appointment_type IN ('PHYSICAL', 'ONLINE')),
    CONSTRAINT chk_appointments_status CHECK (status IN (
        'BOOKED', 'ARRIVED', 'IN_CONSULTATION', 'COMPLETED', 'NO_SHOW', 'CANCELLED'
    )),
    CONSTRAINT chk_appointments_payment_status CHECK (payment_status IN ('PENDING', 'PAID')),
    CONSTRAINT chk_appointments_payment_method CHECK (
        payment_method IS NULL OR payment_method IN ('CASH', 'CARD')
    )
);

-- BR-04: one active appointment per patient per session (history rows may remain)
CREATE UNIQUE INDEX uq_appointments_active_patient
    ON appointments (session_id, patient_id)
    WHERE status IN ('BOOKED', 'ARRIVED', 'IN_CONSULTATION');

CREATE TABLE consultations (
    id                          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    appointment_id              UUID NOT NULL REFERENCES appointments (id),
    doctor_id                   UUID NOT NULL REFERENCES doctors (id),
    diagnosis_encrypted         TEXT,
    advice_encrypted            TEXT,
    prescription_encrypted      TEXT,
    is_read_only                BOOLEAN NOT NULL DEFAULT FALSE,
    started_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ended_at                    TIMESTAMPTZ,
    created_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_consultations_appointment UNIQUE (appointment_id)
);

CREATE TABLE chat_messages (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    consultation_id         UUID NOT NULL REFERENCES consultations (id),
    sender_user_id          UUID NOT NULL REFERENCES users (id),
    body_encrypted          TEXT NOT NULL,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_chat_body_not_blank CHECK (length(body_encrypted) > 0)
);

CREATE TABLE notifications (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id                 UUID NOT NULL REFERENCES users (id),
    notification_type       VARCHAR(40) NOT NULL,
    title                   VARCHAR(160) NOT NULL,
    body                    TEXT NOT NULL,
    is_read                 BOOLEAN NOT NULL DEFAULT FALSE,
    session_id              UUID REFERENCES sessions (id),
    appointment_id          UUID REFERENCES appointments (id),
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_notifications_type CHECK (notification_type IN (
        'CALLED', 'THREE_AWAY', 'SESSION_DELAYED', 'SESSION_CANCELLED', 'CONSULTATION_STARTED'
    ))
);

CREATE TABLE feedback (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    appointment_id          UUID NOT NULL REFERENCES appointments (id),
    patient_id              UUID NOT NULL REFERENCES patients (id),
    doctor_id               UUID NOT NULL REFERENCES doctors (id),
    rating                  INTEGER NOT NULL,
    comment                 TEXT,
    status                  VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_feedback_appointment UNIQUE (appointment_id),
    CONSTRAINT chk_feedback_rating CHECK (rating BETWEEN 1 AND 5),
    CONSTRAINT chk_feedback_status CHECK (status IN ('PENDING', 'APPROVED', 'HIDDEN', 'DELETED'))
);

CREATE TABLE notices (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title                   VARCHAR(160) NOT NULL,
    body                    TEXT NOT NULL,
    is_published            BOOLEAN NOT NULL DEFAULT FALSE,
    published_at            TIMESTAMPTZ,
    created_by              UUID NOT NULL REFERENCES users (id),
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Immutable operational log. Never store medical plaintext here.
CREATE TABLE audit_logs (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id                 UUID REFERENCES users (id),
    action                  VARCHAR(80) NOT NULL,
    entity_type             VARCHAR(40) NOT NULL,
    entity_id               UUID,
    ip_address              VARCHAR(64),
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Trigger preventing UPDATE, DELETE or TRUNCATE on audit_logs
CREATE OR REPLACE FUNCTION prevent_audit_log_change() RETURNS trigger AS $$
BEGIN
    RAISE EXCEPTION 'audit_logs is immutable';
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_audit_logs_no_update ON audit_logs;
CREATE TRIGGER trg_audit_logs_no_update
    BEFORE UPDATE OR DELETE ON audit_logs
    FOR EACH ROW
    EXECUTE FUNCTION prevent_audit_log_change();

DROP TRIGGER IF EXISTS trg_audit_logs_no_truncate ON audit_logs;
CREATE TRIGGER trg_audit_logs_no_truncate
    BEFORE TRUNCATE ON audit_logs
    FOR EACH STATEMENT
    EXECUTE FUNCTION prevent_audit_log_change();

CREATE INDEX idx_sessions_doctor_date ON sessions (doctor_id, session_date);
CREATE INDEX idx_sessions_room_date ON sessions (room_id, session_date);
CREATE INDEX idx_appointments_session_status ON appointments (session_id, status);
CREATE INDEX idx_notifications_user_created ON notifications (user_id, created_at DESC);
CREATE INDEX idx_audit_logs_created ON audit_logs (created_at DESC);
CREATE INDEX idx_chat_messages_consultation ON chat_messages (consultation_id, created_at);

REVOKE UPDATE, DELETE, TRUNCATE ON audit_logs FROM PUBLIC;


================================================================================
FILE: backend/src/main/resources/db/seed-data.sql
================================================================================

-- Non-PII reference data. User/patient/clinical seed rows are created by
-- Spring DataSeeder so AES-256-GCM and HMAC-SHA256 are applied correctly.

INSERT INTO specialisations (id, name, description) VALUES
    ('11111111-1111-4111-8111-111111111001', 'Cardiology', 'Heart and vascular care'),
    ('11111111-1111-4111-8111-111111111002', 'Dermatology', 'Skin, hair and nail conditions'),
    ('11111111-1111-4111-8111-111111111003', 'ENT', 'Ear, nose and throat'),
    ('11111111-1111-4111-8111-111111111004', 'General Medicine', 'Adult general medical consultations'),
    ('11111111-1111-4111-8111-111111111005', 'Gynaecology', 'Women''s health'),
    ('11111111-1111-4111-8111-111111111006', 'Neurology', 'Brain and nerve disorders'),
    ('11111111-1111-4111-8111-111111111007', 'Orthopaedics', 'Bones, joints and sports injuries'),
    ('11111111-1111-4111-8111-111111111008', 'Paediatrics', 'Child health'),
    ('11111111-1111-4111-8111-111111111009', 'Psychiatry', 'Mental health consultations'),
    ('11111111-1111-4111-8111-111111111010', 'Radiology', 'Imaging review clinics'),
    ('11111111-1111-4111-8111-111111111011', 'Surgery', 'General surgical opinions'),
    ('11111111-1111-4111-8111-111111111012', 'Urology', 'Urinary and men''s health'),
    ('11111111-1111-4111-8111-111111111013', 'Ophthalmology', 'Eye care'),
    ('11111111-1111-4111-8111-111111111014', 'Pulmonology', 'Chest and lung clinics'),
    ('11111111-1111-4111-8111-111111111015', 'Endocrinology', 'Hormone and diabetes care')
ON CONFLICT (name) DO NOTHING;

INSERT INTO rooms (id, name, location) VALUES
    ('22222222-2222-4222-8222-222222222001', 'Room 101', 'Block A, Ground Floor'),
    ('22222222-2222-4222-8222-222222222002', 'Room 102', 'Block A, Ground Floor'),
    ('22222222-2222-4222-8222-222222222003', 'Room 201', 'Block B, First Floor'),
    ('22222222-2222-4222-8222-222222222004', 'Room 202', 'Block B, First Floor'),
    ('22222222-2222-4222-8222-222222222005', 'Paediatric Clinic', 'Block C, Ground Floor')
ON CONFLICT (name) DO NOTHING;


================================================================================
FILE: backend/src/test/java/com/medichannel/exception/GlobalExceptionHandlerTest.java
================================================================================

package com.medichannel.exception;

import com.medichannel.controller.AuthController;
import com.medichannel.dto.auth.LoginRequest;
import com.medichannel.service.AuthService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@ExtendWith(MockitoExtension.class)
class GlobalExceptionHandlerTest {

    private MockMvc mockMvc;

    @Mock
    private AuthService authService;

    @BeforeEach
    void setUp() {
        AuthController controller = new AuthController(authService);
        mockMvc = MockMvcBuilders.standaloneSetup(controller)
                .setControllerAdvice(new GlobalExceptionHandler())
                .build();
    }

    @Test
    @DisplayName("Invalid or malformed JSON returns 400 Bad Request")
    void testMalformedJsonReturns400() throws Exception {
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{invalid-json-body"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.message").value("Malformed request body"));
    }

    @Test
    @DisplayName("Invalid enum value in request body returns 400 Bad Request")
    void testInvalidEnumReturns400() throws Exception {
        String invalidPayload = """
                {
                  "email": "patient@test.com",
                  "password": "StrongPassword#123",
                  "fullName": "Test Patient",
                  "nic": "199012345678",
                  "dateOfBirth": "1990-01-01",
                  "gender": "NOT_A_VALID_GENDER",
                  "phone": "0771234567",
                  "address": "Colombo"
                }
                """;

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidPayload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));
    }

    @Test
    @DisplayName("Validation failure on blank fields returns 400 with field errors")
    void testValidationFailureReturns400WithFields() throws Exception {
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.message").value("Validation failed"))
                .andExpect(jsonPath("$.fieldErrors").isArray());
    }

    @Test
    @DisplayName("Unsupported HTTP method returns 405 Method Not Allowed")
    void testMethodNotAllowedReturns405() throws Exception {
        mockMvc.perform(get("/api/auth/login"))
                .andExpect(status().isMethodNotAllowed())
                .andExpect(jsonPath("$.status").value(405))
                .andExpect(jsonPath("$.message").value("Method not allowed"));
    }

    @Test
    @DisplayName("Unsupported Media Type returns 415")
    void testUnsupportedMediaTypeReturns415() throws Exception {
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_XML)
                        .content("<xml></xml>"))
                .andExpect(status().isUnsupportedMediaType())
                .andExpect(jsonPath("$.status").value(415))
                .andExpect(jsonPath("$.message").value("Unsupported media type"));
    }

    @Test
    @DisplayName("Data integrity violation returns 409 Conflict without leaking SQL details")
    void testDataIntegrityViolationReturns409() throws Exception {
        when(authService.login(any(LoginRequest.class), any())).thenThrow(
                new DataIntegrityViolationException("duplicate key value violates unique constraint idx_user_email")
        );

        String validBody = """
                {
                  "email": "test@lankacare.lk",
                  "password": "Password123#"
                }
                """;

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validBody))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status").value(409))
                .andExpect(jsonPath("$.message").value("The request conflicts with existing data"));
    }
}


================================================================================
FILE: backend/src/test/java/com/medichannel/security/AesGcmAttributeConverterTest.java
================================================================================

package com.medichannel.security;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.Base64;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;

class AesGcmAttributeConverterTest {

    private AesGcmAttributeConverter converter;

    @BeforeEach
    void setUp() {
        byte[] key = new byte[32];
        for (int i = 0; i < key.length; i++) {
            key[i] = (byte) i;
        }
        EncryptionService service = new EncryptionService(Base64.getEncoder().encodeToString(key));
        service.init();
        converter = new AesGcmAttributeConverter();
    }

    @Test
    void encryptsWithFreshIvAndDecrypts() {
        String first = converter.convertToDatabaseColumn("Nimal Perera");
        String second = converter.convertToDatabaseColumn("Nimal Perera");
        assertNotEquals(first, second);
        assertEquals("Nimal Perera", converter.convertToEntityAttribute(first));
        assertEquals("Nimal Perera", converter.convertToEntityAttribute(second));
    }
}


================================================================================
FILE: backend/src/test/java/com/medichannel/security/EncryptionServiceTest.java
================================================================================

package com.medichannel.security;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.Base64;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class EncryptionServiceTest {

    @Test
    @DisplayName("Startup fails fast if AES_256_KEY is null or blank")
    void shouldFailFastWhenKeyIsMissingOrBlank() {
        IllegalStateException nullEx = assertThrows(IllegalStateException.class, () -> new EncryptionService(null));
        assertTrue(nullEx.getMessage().contains("AES_256_KEY must be provided"));

        IllegalStateException blankEx = assertThrows(IllegalStateException.class, () -> new EncryptionService("   "));
        assertTrue(blankEx.getMessage().contains("AES_256_KEY must be provided"));
    }

    @Test
    @DisplayName("Startup fails fast if AES_256_KEY is not 32 bytes")
    void shouldFailFastWhenKeyLengthIsNot32Bytes() {
        String shortKey = Base64.getEncoder().encodeToString("too-short".getBytes());
        IllegalStateException ex = assertThrows(IllegalStateException.class, () -> new EncryptionService(shortKey));
        assertTrue(ex.getMessage().contains("32-byte key"));
    }

    @Test
    @DisplayName("EncryptionService initializes successfully with valid 32-byte key")
    void shouldInitializeWithValid32ByteKey() {
        byte[] rawKey = new byte[32];
        for (int i = 0; i < 32; i++) {
            rawKey[i] = (byte) (i + 1);
        }
        String validKey = Base64.getEncoder().encodeToString(rawKey);
        assertDoesNotThrow(() -> {
            EncryptionService service = new EncryptionService(validKey);
            assertNotNull(service);
        });
    }
}


================================================================================
FILE: backend/src/test/java/com/medichannel/security/HmacSha256HasherTest.java
================================================================================

package com.medichannel.security;

import org.junit.jupiter.api.Test;

import java.util.Base64;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;

class HmacSha256HasherTest {

    @Test
    void emailHashIsStableAndCaseInsensitive() {
        byte[] key = new byte[32];
        HmacSha256Hasher hasher = new HmacSha256Hasher(Base64.getEncoder().encodeToString(key));
        assertEquals(hasher.hashEmail("Patient@LankaCare.lk"), hasher.hashEmail("patient@lankacare.lk"));
        assertEquals(64, hasher.hashEmail("patient@lankacare.lk").length());
        assertNotEquals(hasher.hashEmail("a@b.lk"), hasher.hashEmail("c@d.lk"));
    }
}


================================================================================
FILE: backend/src/test/java/com/medichannel/security/JwtServiceTest.java
================================================================================

package com.medichannel.security;

import com.medichannel.entity.UserAccount;
import com.medichannel.enums.Role;
import io.jsonwebtoken.Claims;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

class JwtServiceTest {

    private JwtService jwtService;
    private static final String TEST_SECRET = "superSecretKeyForJwtTokensThatIsAtLeast32BytesLong!";
    private static final long EXPIRATION_MS = 3600000; // 1 hour

    @BeforeEach
    void setUp() {
        jwtService = new JwtService(TEST_SECRET, EXPIRATION_MS);
    }

    @Test
    @DisplayName("Issues signed JWT with user ID and role, parses correctly")
    void testIssueAndParseToken() {
        UUID userId = UUID.randomUUID();
        UserAccount user = new UserAccount();
        user.setId(userId);
        user.setRole(Role.DOCTOR);

        String token = jwtService.issueToken(user);
        assertNotNull(token);

        Claims claims = jwtService.parse(token);
        assertEquals(userId.toString(), claims.getSubject());
        assertEquals("DOCTOR", claims.get("role"));
        assertEquals(userId, jwtService.extractUserId(token));
    }
}


================================================================================
FILE: backend/src/test/java/com/medichannel/security/MedicalPrivacyGuardTest.java
================================================================================

package com.medichannel.security;

import com.medichannel.entity.UserAccount;
import com.medichannel.enums.Role;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.security.access.AccessDeniedException;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MedicalPrivacyGuardTest {

    private MedicalPrivacyGuard guard;

    @BeforeEach
    void setUp() {
        guard = new MedicalPrivacyGuard();
    }

    @Test
    @DisplayName("Admin and Manager roles are flagged as blocked from clinical access")
    void testIsClinicalRoleBlocked() {
        assertTrue(guard.isClinicalRoleBlocked(Role.ADMIN));
        assertTrue(guard.isClinicalRoleBlocked(Role.MANAGER));
        assertFalse(guard.isClinicalRoleBlocked(Role.DOCTOR));
        assertFalse(guard.isClinicalRoleBlocked(Role.CUSTOMER));
    }

    @Test
    @DisplayName("Admin or Manager attempting clinical access throws AccessDeniedException")
    void testStaffClinicalAccessDenied() {
        UserAccount admin = new UserAccount();
        admin.setRole(Role.ADMIN);

        UserAccount manager = new UserAccount();
        manager.setRole(Role.MANAGER);

        assertThrows(AccessDeniedException.class, () -> guard.assertNotStaffClinicalAccess(admin));
        assertThrows(AccessDeniedException.class, () -> guard.assertNotStaffClinicalAccess(manager));
        assertThrows(AccessDeniedException.class, () -> guard.assertNotStaffClinicalAccess(null));
    }

    @Test
    @DisplayName("Treating doctor and owning patient can access clinical notes, other users cannot")
    void testCanReadClinical() {
        UUID patientUserId = UUID.randomUUID();
        UUID doctorUserId = UUID.randomUUID();
        UUID otherPatientUserId = UUID.randomUUID();
        UUID otherDoctorUserId = UUID.randomUUID();

        UserAccount patient = new UserAccount();
        patient.setId(patientUserId);
        patient.setRole(Role.CUSTOMER);

        UserAccount doctor = new UserAccount();
        doctor.setId(doctorUserId);
        doctor.setRole(Role.DOCTOR);

        UserAccount otherPatient = new UserAccount();
        otherPatient.setId(otherPatientUserId);
        otherPatient.setRole(Role.CUSTOMER);

        UserAccount otherDoctor = new UserAccount();
        otherDoctor.setId(otherDoctorUserId);
        otherDoctor.setRole(Role.DOCTOR);

        UserAccount admin = new UserAccount();
        admin.setRole(Role.ADMIN);

        // Allowed
        assertDoesNotThrow(() -> guard.assertCanReadClinical(patient, patientUserId, doctorUserId));
        assertDoesNotThrow(() -> guard.assertCanReadClinical(doctor, patientUserId, doctorUserId));

        // Denied
        assertThrows(AccessDeniedException.class, () -> guard.assertCanReadClinical(otherPatient, patientUserId, doctorUserId));
        assertThrows(AccessDeniedException.class, () -> guard.assertCanReadClinical(otherDoctor, patientUserId, doctorUserId));
        assertThrows(AccessDeniedException.class, () -> guard.assertCanReadClinical(admin, patientUserId, doctorUserId));
    }
}


================================================================================
FILE: backend/src/test/java/com/medichannel/security/SecurityIntegrationTest.java
================================================================================

package com.medichannel.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.medichannel.config.SecurityConfig;
import com.medichannel.controller.ClinicalGuardController;
import com.medichannel.controller.HealthController;
import com.medichannel.controller.PublicCatalogController;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.Role;
import com.medichannel.repository.UserAccountRepository;
import com.medichannel.service.PublicCatalogService;
import io.jsonwebtoken.ExpiredJwtException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.hamcrest.Matchers.containsString;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(controllers = {
        ClinicalGuardController.class,
        HealthController.class,
        PublicCatalogController.class,
        SecurityIntegrationTest.TestRoleEndpointsController.class
})
@Import({
        SecurityConfig.class,
        JwtAuthenticationFilter.class,
        MedicalPrivacyFilter.class,
        MedicalPrivacyGuard.class,
        RestAuthenticationEntryPoint.class,
        RestAccessDeniedHandler.class,
        SecurityIntegrationTest.JacksonConfig.class
})
@TestPropertySource(properties = {
        "medichannel.cors.allowed-origin=http://localhost:3000"
})
class SecurityIntegrationTest {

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
    private UserAccountRepository userAccountRepository;

    @MockBean
    private JwtService jwtService;

    @MockBean
    private PublicCatalogService publicCatalogService;

    private UserAccount customerUser;
    private UserAccount doctorUser;
    private UserAccount managerUser;
    private UserAccount adminUser;

    private final UUID customerId = UUID.randomUUID();
    private final UUID doctorId = UUID.randomUUID();
    private final UUID managerId = UUID.randomUUID();
    private final UUID adminId = UUID.randomUUID();

    @RestController
    static class TestRoleEndpointsController {
        @GetMapping("/api/admin/ping")
        public ResponseEntity<String> adminPing() {
            return ResponseEntity.ok("admin-ok");
        }

        @GetMapping("/api/manager/ping")
        public ResponseEntity<String> managerPing() {
            return ResponseEntity.ok("manager-ok");
        }

        @GetMapping("/api/doctor/ping")
        public ResponseEntity<String> doctorPing() {
            return ResponseEntity.ok("doctor-ok");
        }

        @GetMapping("/api/patient/ping")
        public ResponseEntity<String> patientPing() {
            return ResponseEntity.ok("patient-ok");
        }
    }

    @BeforeEach
    void setUp() {
        customerUser = createUser(customerId, Role.CUSTOMER, true, null);
        doctorUser = createUser(doctorId, Role.DOCTOR, true, null);
        managerUser = createUser(managerId, Role.MANAGER, true, null);
        adminUser = createUser(adminId, Role.ADMIN, true, null);

        when(userAccountRepository.findById(customerId)).thenReturn(Optional.of(customerUser));
        when(userAccountRepository.findById(doctorId)).thenReturn(Optional.of(doctorUser));
        when(userAccountRepository.findById(managerId)).thenReturn(Optional.of(managerUser));
        when(userAccountRepository.findById(adminId)).thenReturn(Optional.of(adminUser));

        when(jwtService.extractUserId("token-customer")).thenReturn(customerId);
        when(jwtService.extractUserId("token-doctor")).thenReturn(doctorId);
        when(jwtService.extractUserId("token-manager")).thenReturn(managerId);
        when(jwtService.extractUserId("token-admin")).thenReturn(adminId);
    }

    private UserAccount createUser(UUID id, Role role, boolean active, Instant lockedUntil) {
        UserAccount user = new UserAccount();
        user.setId(id);
        user.setEmail(role.name().toLowerCase() + "@test.lk");
        user.setEmailHmac("hmac-" + role.name());
        user.setRole(role);
        user.setFullName("Test " + role.name());
        user.setActive(active);
        user.setLockedUntil(lockedUntil);
        user.setPasswordHash("$2a$10$fakehash");
        return user;
    }

    @Test
    @DisplayName("Unauthenticated request to /api/clinical/** returns 401")
    void testUnauthenticatedClinicalReturns401() throws Exception {
        mockMvc.perform(get("/api/clinical/notes"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    @DisplayName("Authenticated CUSTOMER can access clinical notes (returns 200)")
    void testCustomerCanAccessClinicalNotes() throws Exception {
        mockMvc.perform(get("/api/clinical/notes")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-customer"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("restricted-to-patient-and-doctor"));
    }

    @Test
    @DisplayName("Authenticated DOCTOR can access clinical notes (returns 200)")
    void testDoctorCanAccessClinicalNotes() throws Exception {
        mockMvc.perform(get("/api/clinical/notes")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-doctor"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("restricted-to-patient-and-doctor"));
    }

    @Test
    @DisplayName("Authenticated MANAGER accessing /api/clinical/** receives 403 Forbidden with MedicalPrivacyGuard message")
    void testManagerAccessingClinicalReturns403WithPrivacyMessage() throws Exception {
        mockMvc.perform(get("/api/clinical/notes")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-manager"))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.message", containsString("Clinical records are restricted")));
    }

    @Test
    @DisplayName("Authenticated ADMIN accessing /api/clinical/** receives 403 Forbidden with MedicalPrivacyGuard message")
    void testAdminAccessingClinicalReturns403WithPrivacyMessage() throws Exception {
        mockMvc.perform(get("/api/clinical/notes")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-admin"))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.message", containsString("Clinical records are restricted")));
    }

    @Test
    @DisplayName("/api/admin/** returns 403 for CUSTOMER, DOCTOR, MANAGER and 200/404 (not 403) for ADMIN")
    void testAdminEndpointsAuthorization() throws Exception {
        mockMvc.perform(get("/api/admin/ping")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-customer"))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/admin/ping")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-doctor"))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/admin/ping")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-manager"))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/admin/ping")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-admin"))
                .andExpect(status().isNotFound());
    }

    @Test
    @DisplayName("/api/manager/** returns 403 for CUSTOMER, DOCTOR and not-403 for MANAGER, ADMIN")
    void testManagerEndpointsAuthorization() throws Exception {
        mockMvc.perform(get("/api/manager/ping")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-customer"))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/manager/ping")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-doctor"))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/manager/ping")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-manager"))
                .andExpect(status().isNotFound());

        mockMvc.perform(get("/api/manager/ping")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-admin"))
                .andExpect(status().isNotFound());
    }

    @Test
    @DisplayName("/api/doctor/** returns 403 for CUSTOMER and not-403 for DOCTOR")
    void testDoctorEndpointsAuthorization() throws Exception {
        mockMvc.perform(get("/api/doctor/ping")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-customer"))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/doctor/ping")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-doctor"))
                .andExpect(status().isNotFound());
    }

    @Test
    @DisplayName("/api/patient/** returns 403 for DOCTOR and not-403 for CUSTOMER")
    void testPatientEndpointsAuthorization() throws Exception {
        mockMvc.perform(get("/api/patient/ping")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-doctor"))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/patient/ping")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-customer"))
                .andExpect(status().isNotFound());
    }

    @Test
    @DisplayName("/api/public/specialisations and /api/health are reachable without authentication")
    void testPublicEndpointsReachableWithoutAuth() throws Exception {
        when(publicCatalogService.listSpecialisations()).thenReturn(List.of());

        mockMvc.perform(get("/api/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("UP"));

        mockMvc.perform(get("/api/public/specialisations"))
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("Inactive user receives 401")
    void testInactiveUserReceives401() throws Exception {
        UUID inactiveId = UUID.randomUUID();
        UserAccount inactiveUser = createUser(inactiveId, Role.CUSTOMER, false, null);
        when(jwtService.extractUserId("token-inactive")).thenReturn(inactiveId);
        when(userAccountRepository.findById(inactiveId)).thenReturn(Optional.of(inactiveUser));

        mockMvc.perform(get("/api/patient/ping")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-inactive"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    @DisplayName("Locked user receives 401")
    void testLockedUserReceives401() throws Exception {
        UUID lockedId = UUID.randomUUID();
        UserAccount lockedUser = createUser(lockedId, Role.CUSTOMER, true, Instant.now().plusSeconds(900));
        when(jwtService.extractUserId("token-locked")).thenReturn(lockedId);
        when(userAccountRepository.findById(lockedId)).thenReturn(Optional.of(lockedUser));

        mockMvc.perform(get("/api/patient/ping")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-locked"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    @DisplayName("Expired or invalid JWT receives 401")
    void testExpiredJwtReceives401() throws Exception {
        when(jwtService.extractUserId("token-expired"))
                .thenThrow(new ExpiredJwtException(null, null, "Token has expired"));

        mockMvc.perform(get("/api/patient/ping")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer token-expired"))
                .andExpect(status().isUnauthorized());
    }
}


================================================================================
FILE: backend/src/test/java/com/medichannel/service/AuthServiceTest.java
================================================================================

package com.medichannel.service;

import com.medichannel.dto.auth.AuthResponse;
import com.medichannel.dto.auth.ChangePasswordRequest;
import com.medichannel.dto.auth.LoginRequest;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.AuditAction;
import com.medichannel.enums.Role;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.PatientRepository;
import com.medichannel.repository.UserAccountRepository;
import com.medichannel.security.HmacSha256Hasher;
import com.medichannel.security.JwtService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.Instant;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserAccountRepository userAccountRepository;

    @Mock
    private PatientRepository patientRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private HmacSha256Hasher hmacSha256Hasher;

    @Mock
    private JwtService jwtService;

    @Mock
    private AuditService auditService;

    private AuthService authService;

    @BeforeEach
    void setUp() {
        authService = new AuthService(
                userAccountRepository,
                patientRepository,
                passwordEncoder,
                hmacSha256Hasher,
                jwtService,
                auditService,
                5,   // 5 max failed attempts
                15   // 15 minutes lockout
        );
    }

    @Test
    @DisplayName("Successful login resets failed attempts and issues JWT")
    void testSuccessfulLogin() {
        String email = "nimal@lankacare.lk";
        String rawPassword = "ValidPassword123#";
        String emailHmac = "mock-hmac-1234567890";
        UUID userId = UUID.randomUUID();

        UserAccount user = new UserAccount();
        user.setId(userId);
        user.setEmail(email);
        user.setEmailHmac(emailHmac);
        user.setPasswordHash("$2a$10$hashedPasswordHere");
        user.setRole(Role.CUSTOMER);
        user.setFullName("Nimal Silva");
        user.setActive(true);
        user.setFailedLoginAttempts(3);

        when(hmacSha256Hasher.hashEmail(email)).thenReturn(emailHmac);
        when(userAccountRepository.findByEmailHmac(emailHmac)).thenReturn(Optional.of(user));
        when(passwordEncoder.matches(rawPassword, user.getPasswordHash())).thenReturn(true);
        when(jwtService.issueToken(user)).thenReturn("mock.jwt.token");

        AuthResponse response = authService.login(new LoginRequest(email, rawPassword), "127.0.0.1");

        assertNotNull(response);
        assertEquals("mock.jwt.token", response.accessToken());
        assertEquals(0, user.getFailedLoginAttempts());
        assertNotNull(user.getLastLoginAt());
        verify(userAccountRepository).save(user);
    }

    @Test
    @DisplayName("Failed login increments attempts and throws generic 401 error")
    void testFailedPasswordIncrementsAttempts() {
        String email = "nimal@lankacare.lk";
        String emailHmac = "mock-hmac-1234567890";

        UserAccount user = new UserAccount();
        user.setId(UUID.randomUUID());
        user.setEmail(email);
        user.setEmailHmac(emailHmac);
        user.setPasswordHash("$2a$10$hashedPasswordHere");
        user.setActive(true);
        user.setFailedLoginAttempts(1);

        when(hmacSha256Hasher.hashEmail(email)).thenReturn(emailHmac);
        when(userAccountRepository.findByEmailHmac(emailHmac)).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("WrongPassword#", user.getPasswordHash())).thenReturn(false);

        ApiException ex = assertThrows(ApiException.class, () ->
                authService.login(new LoginRequest(email, "WrongPassword#"), "127.0.0.1")
        );

        assertEquals(HttpStatus.UNAUTHORIZED, ex.getStatus());
        assertEquals("Invalid email or password", ex.getMessage());
        assertEquals(2, user.getFailedLoginAttempts());
        verify(userAccountRepository).save(user);
    }

    @Test
    @DisplayName("Account locks for 15 minutes on 5th failed attempt with generic error")
    void testFifthFailedLoginLocksAccount() {
        String email = "nimal@lankacare.lk";
        String emailHmac = "mock-hmac-1234567890";

        UserAccount user = new UserAccount();
        user.setId(UUID.randomUUID());
        user.setEmail(email);
        user.setEmailHmac(emailHmac);
        user.setPasswordHash("$2a$10$hashedPasswordHere");
        user.setActive(true);
        user.setFailedLoginAttempts(4); // 4th attempt previously

        when(hmacSha256Hasher.hashEmail(email)).thenReturn(emailHmac);
        when(userAccountRepository.findByEmailHmac(emailHmac)).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("WrongPassword#", user.getPasswordHash())).thenReturn(false);

        ApiException ex = assertThrows(ApiException.class, () ->
                authService.login(new LoginRequest(email, "WrongPassword#"), "127.0.0.1")
        );

        assertEquals(HttpStatus.UNAUTHORIZED, ex.getStatus());
        assertEquals("Invalid email or password", ex.getMessage());
        assertEquals(5, user.getFailedLoginAttempts());
        assertNotNull(user.getLockedUntil());
        assertTrue(user.getLockedUntil().isAfter(Instant.now()));
        verify(userAccountRepository).save(user);
    }

    @Test
    @DisplayName("Locked account cannot login and returns generic error")
    void testLockedAccountCannotLogin() {
        String email = "nimal@lankacare.lk";
        String emailHmac = "mock-hmac-1234567890";

        UserAccount user = new UserAccount();
        user.setId(UUID.randomUUID());
        user.setEmail(email);
        user.setEmailHmac(emailHmac);
        user.setActive(true);
        user.setLockedUntil(Instant.now().plusSeconds(600)); // locked for next 10 minutes

        when(hmacSha256Hasher.hashEmail(email)).thenReturn(emailHmac);
        when(userAccountRepository.findByEmailHmac(emailHmac)).thenReturn(Optional.of(user));

        ApiException ex = assertThrows(ApiException.class, () ->
                authService.login(new LoginRequest(email, "AnyPassword#"), "127.0.0.1")
        );

        assertEquals(HttpStatus.UNAUTHORIZED, ex.getStatus());
        assertEquals("Invalid email or password", ex.getMessage());
        verify(passwordEncoder, never()).matches(anyString(), anyString());
    }

    @Test
    @DisplayName("Non-existent email runs dummy bcrypt check and returns generic error")
    void testUnknownEmailRunsDummyBcrypt() {
        String email = "nonexistent@lankacare.lk";
        String emailHmac = "mock-hmac-unknown";

        when(hmacSha256Hasher.hashEmail(email)).thenReturn(emailHmac);
        when(userAccountRepository.findByEmailHmac(emailHmac)).thenReturn(Optional.empty());

        ApiException ex = assertThrows(ApiException.class, () ->
                authService.login(new LoginRequest(email, "SecretPassword#1"), "127.0.0.1")
        );

        assertEquals(HttpStatus.UNAUTHORIZED, ex.getStatus());
        assertEquals("Invalid email or password", ex.getMessage());
        verify(passwordEncoder).matches(eq("SecretPassword#1"), anyString());
    }

    @Test
    @DisplayName("changePassword succeeds, updates hash, clears mustChangePassword flag, and logs audit")
    void testChangePasswordSuccess() {
        UUID userId = UUID.randomUUID();
        UserAccount user = new UserAccount();
        user.setId(userId);
        user.setPasswordHash("$2a$10$oldHashValue");
        user.setMustChangePassword(true);
        user.setFailedLoginAttempts(2);

        ChangePasswordRequest request = new ChangePasswordRequest("OldPassword#1", "NewPassword#2");

        when(userAccountRepository.findById(userId)).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("OldPassword#1", "$2a$10$oldHashValue")).thenReturn(true);
        when(passwordEncoder.encode("NewPassword#2")).thenReturn("$2a$10$newHashValue");

        authService.changePassword(user, request, "192.168.1.50");

        assertEquals("$2a$10$newHashValue", user.getPasswordHash());
        assertEquals(false, user.isMustChangePassword());
        assertEquals(0, user.getFailedLoginAttempts());
        verify(userAccountRepository).save(user);
        verify(auditService).record(user, AuditAction.PASSWORD_CHANGED, "USER", userId, "192.168.1.50");
    }

    @Test
    @DisplayName("changePassword fails when current password does not match")
    void testChangePasswordFailsWrongCurrentPassword() {
        UUID userId = UUID.randomUUID();
        UserAccount user = new UserAccount();
        user.setId(userId);
        user.setPasswordHash("$2a$10$oldHashValue");
        user.setMustChangePassword(true);

        ChangePasswordRequest request = new ChangePasswordRequest("WrongOldPassword#1", "NewPassword#2");

        when(userAccountRepository.findById(userId)).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("WrongOldPassword#1", "$2a$10$oldHashValue")).thenReturn(false);

        ApiException ex = assertThrows(ApiException.class, () ->
                authService.changePassword(user, request, "192.168.1.50")
        );

        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatus());
        assertEquals("Current password does not match", ex.getMessage());
        verify(passwordEncoder, never()).encode(anyString());
        verify(userAccountRepository, never()).save(any());
        verify(auditService, never()).record(any(), any(), any(), any(), any());
    }

    @Test
    @DisplayName("changePassword fails when new password matches current password")
    void testChangePasswordFailsSamePassword() {
        UUID userId = UUID.randomUUID();
        UserAccount user = new UserAccount();
        user.setId(userId);
        user.setPasswordHash("$2a$10$oldHashValue");

        ChangePasswordRequest request = new ChangePasswordRequest("SamePassword#1", "SamePassword#1");

        when(userAccountRepository.findById(userId)).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("SamePassword#1", "$2a$10$oldHashValue")).thenReturn(true);

        ApiException ex = assertThrows(ApiException.class, () ->
                authService.changePassword(user, request, "192.168.1.50")
        );

        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatus());
        assertEquals("New password cannot be the same as the current password", ex.getMessage());
        verify(passwordEncoder, never()).encode(anyString());
        verify(userAccountRepository, never()).save(any());
        verify(auditService, never()).record(any(), any(), any(), any(), any());
    }
}


================================================================================
FILE: backend/src/test/java/com/medichannel/service/ChannelSessionCacheEvictionTest.java
================================================================================

package com.medichannel.service;

import com.medichannel.config.CacheConfig;
import com.medichannel.dto.session.SessionCreateRequest;
import com.medichannel.entity.ChannelSession;
import com.medichannel.entity.Doctor;
import com.medichannel.entity.Specialisation;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;
import com.medichannel.repository.AppointmentRepository;
import com.medichannel.repository.ChannelSessionRepository;
import com.medichannel.repository.DoctorRepository;
import com.medichannel.repository.NoticeRepository;
import com.medichannel.repository.RoomRepository;
import com.medichannel.repository.SpecialisationRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.Cache;
import org.springframework.cache.CacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;
import org.springframework.context.support.PropertySourcesPlaceholderConfigurer;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@SpringJUnitConfig(classes = ChannelSessionCacheEvictionTest.TestConfig.class)
@TestPropertySource(properties = "medichannel.cache.public-ttl-seconds=60")
class ChannelSessionCacheEvictionTest {

    @Configuration
    @Import({
            CacheConfig.class,
            PublicDoctorCatalogCache.class,
            PublicCatalogService.class,
            ChannelSessionService.class
    })
    static class TestConfig {
        @Bean
        static PropertySourcesPlaceholderConfigurer propertySourcesPlaceholderConfigurer() {
            return new PropertySourcesPlaceholderConfigurer();
        }

        @Bean
        ChannelSessionRepository channelSessionRepository() {
            return Mockito.mock(ChannelSessionRepository.class);
        }

        @Bean
        DoctorRepository doctorRepository() {
            return Mockito.mock(DoctorRepository.class);
        }

        @Bean
        RoomRepository roomRepository() {
            return Mockito.mock(RoomRepository.class);
        }

        @Bean
        AppointmentRepository appointmentRepository() {
            return Mockito.mock(AppointmentRepository.class);
        }

        @Bean
        AuditService auditService() {
            return Mockito.mock(AuditService.class);
        }

        @Bean
        SpecialisationRepository specialisationRepository() {
            return Mockito.mock(SpecialisationRepository.class);
        }

        @Bean
        NoticeRepository noticeRepository() {
            return Mockito.mock(NoticeRepository.class);
        }
    }

    @Autowired
    private PublicCatalogService publicCatalogService;
    @Autowired
    private ChannelSessionService sessionService;
    @Autowired
    private CacheManager cacheManager;
    @Autowired
    private DoctorRepository doctorRepository;
    @Autowired
    private ChannelSessionRepository sessionRepository;
    @Autowired
    private AppointmentRepository appointmentRepository;

    @BeforeEach
    void resetAll() {
        cacheManager.getCacheNames().forEach(name -> {
            Cache cache = cacheManager.getCache(name);
            if (cache != null) {
                cache.clear();
            }
        });
        Mockito.reset(doctorRepository, sessionRepository, appointmentRepository);
    }

    @Test
    void creatingSessionEvictsPublicDoctorsCache() {
        UserAccount user = new UserAccount();
        user.setId(UUID.randomUUID());
        user.setFullName("Dr. Nimal Silva");

        Specialisation spec = new Specialisation();
        spec.setId(UUID.randomUUID());
        spec.setName("Cardiology");

        Doctor doctor = new Doctor();
        doctor.setId(UUID.randomUUID());
        doctor.setUser(user);
        doctor.setSpecialisation(spec);
        doctor.setSlmcNumber("SLMC-12345");
        doctor.setQualifications("MBBS, MD");
        doctor.setConsultationFee(new BigDecimal("3500.00"));
        doctor.setActive(true);

        when(doctorRepository.findPublicCatalog(null)).thenReturn(List.of(doctor));
        when(doctorRepository.findWithDetailsById(doctor.getId())).thenReturn(Optional.of(doctor));
        when(sessionRepository.countDoctorOverlaps(any(), any(), any(), any(), any())).thenReturn(0L);
        when(sessionRepository.save(any(ChannelSession.class))).thenAnswer(inv -> {
            ChannelSession s = inv.getArgument(0);
            s.setId(UUID.randomUUID());
            return s;
        });
        when(appointmentRepository.countActiveBySessionId(any())).thenReturn(0L);
        when(appointmentRepository.findMaxNumberBySessionId(any())).thenReturn(0);

        publicCatalogService.listDoctors(null);
        publicCatalogService.listDoctors(null);
        verify(doctorRepository, times(1)).findPublicCatalog(null);

        sessionService.createSession(new SessionCreateRequest(
                doctor.getId(),
                null,
                LocalDate.now(ChannelSessionService.COLOMBO_ZONE).plusDays(2),
                LocalTime.of(17, 0),
                LocalTime.of(19, 0),
                SessionType.ONLINE,
                15,
                10,
                new BigDecimal("3000.00"),
                SessionStatus.OPEN
        ));

        publicCatalogService.listDoctors(null);
        verify(doctorRepository, times(2)).findPublicCatalog(null);
    }
}


================================================================================
FILE: backend/src/test/java/com/medichannel/service/ChannelSessionServiceTest.java
================================================================================

package com.medichannel.service;

import com.medichannel.dto.session.SessionCreateRequest;
import com.medichannel.dto.session.SessionDelayRequest;
import com.medichannel.dto.session.SessionResponse;
import com.medichannel.entity.Appointment;
import com.medichannel.entity.ChannelSession;
import com.medichannel.entity.Doctor;
import com.medichannel.entity.Room;
import com.medichannel.entity.Specialisation;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.AuditAction;
import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;
import com.medichannel.event.SessionChangedEvent;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.AppointmentRepository;
import com.medichannel.repository.ChannelSessionRepository;
import com.medichannel.repository.DoctorRepository;
import com.medichannel.repository.RoomRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.http.HttpStatus;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ChannelSessionServiceTest {

    @Mock
    private ChannelSessionRepository sessionRepository;
    @Mock
    private DoctorRepository doctorRepository;
    @Mock
    private RoomRepository roomRepository;
    @Mock
    private AppointmentRepository appointmentRepository;
    @Mock
    private AuditService auditService;
    @Mock
    private ApplicationEventPublisher eventPublisher;

    private ChannelSessionService service;

    @BeforeEach
    void setUp() {
        service = new ChannelSessionService(
                sessionRepository,
                doctorRepository,
                roomRepository,
                appointmentRepository,
                auditService,
                eventPublisher
        );
    }

    @Test
    void createPhysicalSessionRequiresRoom_BR01() {
        Doctor doctor = sampleDoctor();
        when(doctorRepository.findWithDetailsById(doctor.getId())).thenReturn(Optional.of(doctor));

        SessionCreateRequest request = new SessionCreateRequest(
                doctor.getId(),
                null,
                LocalDate.now(ChannelSessionService.COLOMBO_ZONE).plusDays(1),
                LocalTime.of(9, 0),
                LocalTime.of(11, 0),
                SessionType.PHYSICAL,
                20,
                10,
                new BigDecimal("3500.00"),
                SessionStatus.OPEN
        );

        ApiException ex = assertThrows(ApiException.class, () -> service.createSession(request));
        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatus());
    }

    @Test
    void createOnlineSessionRejectsRoom_BR01() {
        Doctor doctor = sampleDoctor();
        when(doctorRepository.findWithDetailsById(doctor.getId())).thenReturn(Optional.of(doctor));

        SessionCreateRequest request = new SessionCreateRequest(
                doctor.getId(),
                UUID.randomUUID(),
                LocalDate.now(ChannelSessionService.COLOMBO_ZONE).plusDays(1),
                LocalTime.of(14, 0),
                LocalTime.of(16, 0),
                SessionType.ONLINE,
                15,
                15,
                new BigDecimal("2500.00"),
                SessionStatus.OPEN
        );

        ApiException ex = assertThrows(ApiException.class, () -> service.createSession(request));
        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatus());
    }

    @Test
    void createSessionRejectsDoctorOverlapWith409_BR02() {
        Doctor doctor = sampleDoctor();
        Room room = sampleRoom();
        LocalDate tomorrow = LocalDate.now(ChannelSessionService.COLOMBO_ZONE).plusDays(1);

        when(doctorRepository.findWithDetailsById(doctor.getId())).thenReturn(Optional.of(doctor));
        when(roomRepository.findById(room.getId())).thenReturn(Optional.of(room));
        when(sessionRepository.countDoctorOverlaps(
                doctor.getId(), tomorrow, LocalTime.of(9, 30), LocalTime.of(11, 30), null
        )).thenReturn(1L);

        SessionCreateRequest request = new SessionCreateRequest(
                doctor.getId(),
                room.getId(),
                tomorrow,
                LocalTime.of(9, 30),
                LocalTime.of(11, 30),
                SessionType.PHYSICAL,
                20,
                10,
                new BigDecimal("3500.00"),
                SessionStatus.OPEN
        );

        ApiException ex = assertThrows(ApiException.class, () -> service.createSession(request));
        assertEquals(HttpStatus.CONFLICT, ex.getStatus());
    }

    @Test
    void createSessionRejectsRoomOverlapWith409_BR02() {
        Doctor doctor = sampleDoctor();
        Room room = sampleRoom();
        LocalDate tomorrow = LocalDate.now(ChannelSessionService.COLOMBO_ZONE).plusDays(1);

        when(doctorRepository.findWithDetailsById(doctor.getId())).thenReturn(Optional.of(doctor));
        when(roomRepository.findById(room.getId())).thenReturn(Optional.of(room));
        when(sessionRepository.countDoctorOverlaps(any(), any(), any(), any(), any())).thenReturn(0L);
        when(sessionRepository.countRoomOverlaps(
                room.getId(), tomorrow, LocalTime.of(9, 0), LocalTime.of(11, 0), null
        )).thenReturn(1L);

        SessionCreateRequest request = new SessionCreateRequest(
                doctor.getId(),
                room.getId(),
                tomorrow,
                LocalTime.of(9, 0),
                LocalTime.of(11, 0),
                SessionType.PHYSICAL,
                20,
                10,
                new BigDecimal("3500.00"),
                SessionStatus.OPEN
        );

        ApiException ex = assertThrows(ApiException.class, () -> service.createSession(request));
        assertEquals(HttpStatus.CONFLICT, ex.getStatus());
    }

    @Test
    void createOnlineSessionSucceedsWithoutRoom() {
        Doctor doctor = sampleDoctor();
        LocalDate tomorrow = LocalDate.now(ChannelSessionService.COLOMBO_ZONE).plusDays(1);

        when(doctorRepository.findWithDetailsById(doctor.getId())).thenReturn(Optional.of(doctor));
        when(sessionRepository.countDoctorOverlaps(any(), any(), any(), any(), any())).thenReturn(0L);
        when(sessionRepository.save(any(ChannelSession.class))).thenAnswer(inv -> {
            ChannelSession s = inv.getArgument(0);
            s.setId(UUID.randomUUID());
            return s;
        });
        when(appointmentRepository.countActiveBySessionId(any())).thenReturn(0L);
        when(appointmentRepository.findMaxNumberBySessionId(any())).thenReturn(0);

        SessionCreateRequest request = new SessionCreateRequest(
                doctor.getId(),
                null,
                tomorrow,
                LocalTime.of(18, 0),
                LocalTime.of(20, 0),
                SessionType.ONLINE,
                12,
                10,
                new BigDecimal("2500.00"),
                null
        );

        SessionResponse response = service.createSession(request);

        assertEquals(SessionStatus.SCHEDULED, response.status());
        assertNull(response.roomId());
        assertEquals(12, response.numbersLeft());
        verify(eventPublisher).publishEvent(any(SessionChangedEvent.class));
    }

    @Test
    void delaySessionRecalculatesActiveAppointmentTimes_BR06() {
        ChannelSession session = sampleSession();
        session.setStartTime(LocalTime.of(9, 0));
        session.setMinutesPerPatient(10);

        Appointment appt1 = new Appointment();
        appt1.setAppointmentNumber(1);
        appt1.setStatus(AppointmentStatus.BOOKED);
        appt1.setEstimatedTime(LocalTime.of(9, 0));

        Appointment appt3 = new Appointment();
        appt3.setAppointmentNumber(3);
        appt3.setStatus(AppointmentStatus.ARRIVED);
        appt3.setEstimatedTime(LocalTime.of(9, 20));

        Appointment cancelled = new Appointment();
        cancelled.setAppointmentNumber(2);
        cancelled.setStatus(AppointmentStatus.CANCELLED);
        cancelled.setEstimatedTime(LocalTime.of(9, 10));

        when(sessionRepository.findWithDetailsById(session.getId())).thenReturn(Optional.of(session));
        when(sessionRepository.save(any(ChannelSession.class))).thenAnswer(inv -> inv.getArgument(0));
        when(appointmentRepository.findBySessionIdOrderByAppointmentNumberAsc(session.getId()))
                .thenReturn(List.of(appt1, cancelled, appt3));
        when(appointmentRepository.countActiveBySessionId(session.getId())).thenReturn(2L);
        when(appointmentRepository.findMaxNumberBySessionId(session.getId())).thenReturn(3);

        SessionResponse response = service.delaySession(session.getId(), new SessionDelayRequest(25));

        assertEquals(25, response.delayMinutes());
        assertEquals(LocalTime.of(9, 25), appt1.getEstimatedTime());
        assertEquals(LocalTime.of(9, 45), appt3.getEstimatedTime());
        assertEquals(LocalTime.of(9, 10), cancelled.getEstimatedTime());
        assertEquals(17, response.numbersLeft()); // 20 - highest issued (3), never reuses #2
    }

    @Test
    void cancelSessionCancelsActiveAppointmentsAndRecordsAuditLog() {
        ChannelSession session = sampleSession();
        UserAccount manager = new UserAccount();
        manager.setId(UUID.randomUUID());

        Appointment booked = new Appointment();
        booked.setAppointmentNumber(1);
        booked.setStatus(AppointmentStatus.BOOKED);

        when(sessionRepository.findWithDetailsById(session.getId())).thenReturn(Optional.of(session));
        when(sessionRepository.save(any(ChannelSession.class))).thenAnswer(inv -> inv.getArgument(0));
        when(appointmentRepository.findBySessionIdOrderByAppointmentNumberAsc(session.getId()))
                .thenReturn(List.of(booked));
        when(appointmentRepository.countActiveBySessionId(session.getId())).thenReturn(0L);

        SessionResponse response = service.cancelSession(session.getId(), manager, "127.0.0.1");

        assertEquals(SessionStatus.CANCELLED, response.status());
        assertEquals(0, response.numbersLeft());
        assertEquals(AppointmentStatus.CANCELLED, booked.getStatus());
        assertNotNull(booked.getCancelledAt());
        verify(auditService).record(eq(manager), eq(AuditAction.SESSION_CANCELLED), eq("ChannelSession"), eq(session.getId()), eq("127.0.0.1"));
        verify(eventPublisher).publishEvent(any(SessionChangedEvent.class));
    }

    private Doctor sampleDoctor() {
        UserAccount user = new UserAccount();
        user.setId(UUID.randomUUID());
        user.setFullName("Dr. Nimal Silva");

        Specialisation spec = new Specialisation();
        spec.setId(UUID.randomUUID());
        spec.setName("Cardiology");

        Doctor doctor = new Doctor();
        doctor.setId(UUID.randomUUID());
        doctor.setUser(user);
        doctor.setSpecialisation(spec);
        doctor.setSlmcNumber("SLMC-12345");
        doctor.setQualifications("MBBS, MD");
        doctor.setConsultationFee(new BigDecimal("3500.00"));
        doctor.setActive(true);
        return doctor;
    }

    private Room sampleRoom() {
        Room room = new Room();
        room.setId(UUID.randomUUID());
        room.setName("Room 101");
        room.setLocation("1st Floor");
        room.setActive(true);
        return room;
    }

    private ChannelSession sampleSession() {
        ChannelSession session = new ChannelSession();
        session.setId(UUID.randomUUID());
        session.setDoctor(sampleDoctor());
        session.setRoom(sampleRoom());
        session.setSessionDate(LocalDate.now(ChannelSessionService.COLOMBO_ZONE).plusDays(1));
        session.setStartTime(LocalTime.of(9, 0));
        session.setEndTime(LocalTime.of(12, 0));
        session.setSessionType(SessionType.PHYSICAL);
        session.setMaxPatients(20);
        session.setMinutesPerPatient(10);
        session.setFee(new BigDecimal("3500.00"));
        session.setDelayMinutes(0);
        session.setStatus(SessionStatus.OPEN);
        return session;
    }
}


================================================================================
FILE: backend/src/test/java/com/medichannel/service/ConsultationServiceTest.java
================================================================================

package com.medichannel.service;

import com.medichannel.dto.consultation.ConsultationResponse;
import com.medichannel.dto.consultation.ConsultationUpsertRequest;
import com.medichannel.entity.Appointment;
import com.medichannel.entity.ChannelSession;
import com.medichannel.entity.Consultation;
import com.medichannel.entity.Doctor;
import com.medichannel.entity.Patient;
import com.medichannel.entity.Specialisation;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.AuditAction;
import com.medichannel.enums.Role;
import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;
import com.medichannel.event.QueueUpdatedEvent;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.AppointmentRepository;
import com.medichannel.repository.ConsultationRepository;
import com.medichannel.security.MedicalPrivacyGuard;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.AccessDeniedException;

import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ConsultationServiceTest {

    @Mock
    private ConsultationRepository consultationRepository;
    @Mock
    private AppointmentRepository appointmentRepository;
    @Mock
    private AuditService auditService;
    @Mock
    private ApplicationEventPublisher eventPublisher;

    private ConsultationService service;

    @BeforeEach
    void setUp() {
        service = new ConsultationService(
                consultationRepository,
                appointmentRepository,
                new MedicalPrivacyGuard(),
                auditService,
                eventPublisher
        );
    }

    @Test
    void treatingDoctorCanSaveAndEndConsultationWhichLocksReadOnly_BR09() {
        Appointment appointment = sampleAppointment(AppointmentStatus.IN_CONSULTATION);
        UserAccount doctorUser = appointment.getSession().getDoctor().getUser();
        Consultation consultation = sampleConsultation(appointment, false);

        when(appointmentRepository.findWithDetailsById(appointment.getId())).thenReturn(Optional.of(appointment));
        when(consultationRepository.findByAppointmentId(appointment.getId())).thenReturn(Optional.of(consultation));
        when(consultationRepository.save(any(Consultation.class))).thenAnswer(inv -> inv.getArgument(0));
        when(appointmentRepository.save(any(Appointment.class))).thenAnswer(inv -> inv.getArgument(0));

        ConsultationUpsertRequest request = new ConsultationUpsertRequest(
                "Mild seasonal allergic rhinitis",
                "Avoid dust exposure and stay hydrated",
                "Cetirizine 10mg once daily at night for 5 days"
        );

        ConsultationResponse saved = service.saveNotes(appointment.getId(), request, doctorUser);
        assertEquals("Mild seasonal allergic rhinitis", saved.diagnosis());

        ConsultationResponse ended = service.endConsultation(appointment.getId(), request, doctorUser);
        assertTrue(ended.readOnly());
        assertNotNull(ended.endedAt());
        assertEquals(AppointmentStatus.COMPLETED, appointment.getStatus());
        verify(eventPublisher).publishEvent(any(QueueUpdatedEvent.class));

        // Once read-only, further edits must be rejected with 409 Conflict
        ApiException lockedEx = assertThrows(ApiException.class,
                () -> service.saveNotes(appointment.getId(), request, doctorUser));
        assertEquals(HttpStatus.CONFLICT, lockedEx.getStatus());
    }

    @Test
    void endConsultationRequiresDiagnosisSummary() {
        Appointment appointment = sampleAppointment(AppointmentStatus.IN_CONSULTATION);
        UserAccount doctorUser = appointment.getSession().getDoctor().getUser();
        Consultation consultation = sampleConsultation(appointment, false);

        when(appointmentRepository.findWithDetailsById(appointment.getId())).thenReturn(Optional.of(appointment));
        when(consultationRepository.findByAppointmentId(appointment.getId())).thenReturn(Optional.of(consultation));

        ApiException ex = assertThrows(ApiException.class,
                () -> service.endConsultation(appointment.getId(), new ConsultationUpsertRequest("   ", "Rest", null), doctorUser));
        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatus());
    }

    @Test
    void owningPatientCanReadSummaryAndRecordsAuditLog() {
        Appointment appointment = sampleAppointment(AppointmentStatus.COMPLETED);
        UserAccount patientUser = appointment.getPatient().getUser();
        Consultation consultation = sampleConsultation(appointment, true);
        consultation.setDiagnosis("Viral fever");

        when(appointmentRepository.findWithDetailsById(appointment.getId())).thenReturn(Optional.of(appointment));
        when(consultationRepository.findByAppointmentId(appointment.getId())).thenReturn(Optional.of(consultation));

        ConsultationResponse response = service.getByAppointmentId(appointment.getId(), patientUser, "192.168.1.10");

        assertEquals("Viral fever", response.diagnosis());
        verify(auditService).record(
                eq(patientUser),
                eq(AuditAction.CLINICAL_RECORD_OPENED),
                eq("Consultation"),
                eq(consultation.getId()),
                eq("192.168.1.10")
        );
    }

    @Test
    void blocksAdminManagerOtherDoctorAndOtherPatientFromClinicalData() {
        Appointment appointment = sampleAppointment(AppointmentStatus.COMPLETED);
        when(appointmentRepository.findWithDetailsById(appointment.getId())).thenReturn(Optional.of(appointment));

        UserAccount admin = userWithRole(Role.ADMIN);
        UserAccount manager = userWithRole(Role.MANAGER);
        UserAccount otherDoctor = userWithRole(Role.DOCTOR);
        UserAccount otherPatient = userWithRole(Role.CUSTOMER);

        assertThrows(AccessDeniedException.class,
                () -> service.getByAppointmentId(appointment.getId(), admin, "127.0.0.1"));
        assertThrows(AccessDeniedException.class,
                () -> service.getByAppointmentId(appointment.getId(), manager, "127.0.0.1"));
        assertThrows(AccessDeniedException.class,
                () -> service.getByAppointmentId(appointment.getId(), otherDoctor, "127.0.0.1"));
        assertThrows(AccessDeniedException.class,
                () -> service.getByAppointmentId(appointment.getId(), otherPatient, "127.0.0.1"));
    }

    @Test
    void patientCannotWriteConsultationNotes() {
        Appointment appointment = sampleAppointment(AppointmentStatus.IN_CONSULTATION);
        UserAccount patientUser = appointment.getPatient().getUser();

        when(appointmentRepository.findWithDetailsById(appointment.getId())).thenReturn(Optional.of(appointment));

        assertThrows(AccessDeniedException.class,
                () -> service.saveNotes(appointment.getId(), new ConsultationUpsertRequest("Dx", null, null), patientUser));
    }

    @Test
    void cannotOpenConsultationBeforeDoctorStartsAppointment_BR09() {
        Appointment booked = sampleAppointment(AppointmentStatus.BOOKED);
        UserAccount patientUser = booked.getPatient().getUser();

        when(appointmentRepository.findWithDetailsById(booked.getId())).thenReturn(Optional.of(booked));
        when(consultationRepository.findByAppointmentId(booked.getId())).thenReturn(Optional.empty());

        ApiException ex = assertThrows(ApiException.class,
                () -> service.getByAppointmentId(booked.getId(), patientUser, "127.0.0.1"));
        assertEquals(HttpStatus.NOT_FOUND, ex.getStatus());
    }

    private UserAccount userWithRole(Role role) {
        UserAccount user = new UserAccount();
        user.setId(UUID.randomUUID());
        user.setRole(role);
        user.setFullName(role.name() + " User");
        return user;
    }

    private Appointment sampleAppointment(AppointmentStatus status) {
        UserAccount doctorUser = userWithRole(Role.DOCTOR);
        doctorUser.setFullName("Dr. Nimal Silva");

        Specialisation spec = new Specialisation();
        spec.setId(UUID.randomUUID());
        spec.setName("Cardiology");

        Doctor doctor = new Doctor();
        doctor.setId(UUID.randomUUID());
        doctor.setUser(doctorUser);
        doctor.setSpecialisation(spec);
        doctor.setSlmcNumber("SLMC-12345");
        doctor.setQualifications("MBBS, MD");

        ChannelSession session = new ChannelSession();
        session.setId(UUID.randomUUID());
        session.setDoctor(doctor);
        session.setSessionDate(LocalDate.now(ChannelSessionService.COLOMBO_ZONE));
        session.setStartTime(LocalTime.of(9, 0));
        session.setSessionType(SessionType.ONLINE);
        session.setStatus(SessionStatus.IN_PROGRESS);
        session.setNowServing(1);

        UserAccount patientUser = userWithRole(Role.CUSTOMER);
        patientUser.setFullName("Kamal Perera");

        Patient patient = new Patient();
        patient.setId(UUID.randomUUID());
        patient.setUser(patientUser);

        Appointment appointment = new Appointment();
        appointment.setId(UUID.randomUUID());
        appointment.setSession(session);
        appointment.setPatient(patient);
        appointment.setAppointmentNumber(1);
        appointment.setAppointmentType(SessionType.ONLINE);
        appointment.setStatus(status);
        appointment.setBookingReference("MC-2026-001");
        appointment.setReasonForVisit("Persistent cough");
        return appointment;
    }

    private Consultation sampleConsultation(Appointment appointment, boolean readOnly) {
        Consultation consultation = new Consultation();
        consultation.setId(UUID.randomUUID());
        consultation.setAppointment(appointment);
        consultation.setDoctor(appointment.getSession().getDoctor());
        consultation.setReadOnly(readOnly);
        consultation.setStartedAt(Instant.now());
        if (readOnly) {
            consultation.setEndedAt(Instant.now());
        }
        return consultation;
    }
}


================================================================================
FILE: backend/src/test/java/com/medichannel/service/DoctorWorkspaceServiceTest.java
================================================================================

package com.medichannel.service;

import com.medichannel.dto.doctor.DoctorSessionQueueDto;
import com.medichannel.entity.Appointment;
import com.medichannel.entity.ChannelSession;
import com.medichannel.entity.Consultation;
import com.medichannel.entity.Doctor;
import com.medichannel.entity.Patient;
import com.medichannel.entity.Room;
import com.medichannel.entity.Specialisation;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.AppointmentStatus;
import com.medichannel.enums.PaymentStatus;
import com.medichannel.enums.SessionStatus;
import com.medichannel.enums.SessionType;
import com.medichannel.event.QueueUpdatedEvent;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.AppointmentRepository;
import com.medichannel.repository.ChannelSessionRepository;
import com.medichannel.repository.ConsultationRepository;
import com.medichannel.repository.DoctorRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.http.HttpStatus;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyCollection;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class DoctorWorkspaceServiceTest {

    @Mock
    private DoctorRepository doctorRepository;
    @Mock
    private ChannelSessionRepository sessionRepository;
    @Mock
    private AppointmentRepository appointmentRepository;
    @Mock
    private ConsultationRepository consultationRepository;
    @Mock
    private ApplicationEventPublisher eventPublisher;

    private DoctorWorkspaceService service;

    @BeforeEach
    void setUp() {
        service = new DoctorWorkspaceService(
                doctorRepository,
                sessionRepository,
                appointmentRepository,
                consultationRepository,
                eventPublisher
        );
    }

    @Test
    void blocksAnotherDoctorFromAccessingSessionWith403() {
        ChannelSession session = sampleSession(SessionType.PHYSICAL, SessionStatus.OPEN);
        UUID otherDoctorUserId = UUID.randomUUID();

        when(sessionRepository.findWithDetailsById(session.getId())).thenReturn(Optional.of(session));

        ApiException ex = assertThrows(ApiException.class,
                () -> service.getSessionQueue(otherDoctorUserId, session.getId()));
        assertEquals(HttpStatus.FORBIDDEN, ex.getStatus());
    }

    @Test
    void physicalSessionCallNextOnlyCallsArrivedPatientAndNotifiesThreeAway_BR08() {
        ChannelSession session = sampleSession(SessionType.PHYSICAL, SessionStatus.IN_PROGRESS);
        UUID doctorUserId = session.getDoctor().getUser().getId();

        Appointment bookedNotArrived = sampleAppointment(session, 1, AppointmentStatus.BOOKED);
        Appointment arrivedFirst = sampleAppointment(session, 2, AppointmentStatus.ARRIVED);
        Appointment threeAway = sampleAppointment(session, 5, AppointmentStatus.BOOKED);

        when(sessionRepository.findWithDetailsById(session.getId())).thenReturn(Optional.of(session));
        when(appointmentRepository.findQueueBySessionId(session.getId()))
                .thenReturn(List.of(bookedNotArrived, arrivedFirst, threeAway));
        when(sessionRepository.save(any(ChannelSession.class))).thenAnswer(inv -> inv.getArgument(0));
        when(appointmentRepository.save(any(Appointment.class))).thenAnswer(inv -> inv.getArgument(0));
        when(consultationRepository.findByAppointmentId(arrivedFirst.getId())).thenReturn(Optional.empty());
        when(consultationRepository.save(any(Consultation.class))).thenAnswer(inv -> inv.getArgument(0));
        when(consultationRepository.findByAppointmentIdIn(anyCollection())).thenReturn(List.of());

        DoctorSessionQueueDto result = service.callNextPatient(doctorUserId, session.getId());

        assertEquals(AppointmentStatus.IN_CONSULTATION, arrivedFirst.getStatus());
        assertEquals(2, result.session().nowServing());

        ArgumentCaptor<QueueUpdatedEvent> eventCaptor = ArgumentCaptor.forClass(QueueUpdatedEvent.class);
        verify(eventPublisher).publishEvent(eventCaptor.capture());
        assertEquals(arrivedFirst.getPatient().getUser().getId(), eventCaptor.getValue().calledPatientUserId());
        assertEquals(threeAway.getPatient().getUser().getId(), eventCaptor.getValue().threeAwayPatientUserId());
    }

    @Test
    void onlineSessionCallNextTransitionsDirectlyFromBookedToInConsultation_BR08() {
        ChannelSession session = sampleSession(SessionType.ONLINE, SessionStatus.IN_PROGRESS);
        UUID doctorUserId = session.getDoctor().getUser().getId();

        Appointment onlineBooked = sampleAppointment(session, 1, AppointmentStatus.BOOKED);

        when(sessionRepository.findWithDetailsById(session.getId())).thenReturn(Optional.of(session));
        when(appointmentRepository.findQueueBySessionId(session.getId())).thenReturn(List.of(onlineBooked));
        when(sessionRepository.save(any(ChannelSession.class))).thenAnswer(inv -> inv.getArgument(0));
        when(appointmentRepository.save(any(Appointment.class))).thenAnswer(inv -> inv.getArgument(0));
        when(consultationRepository.findByAppointmentId(onlineBooked.getId())).thenReturn(Optional.empty());
        when(consultationRepository.save(any(Consultation.class))).thenAnswer(inv -> inv.getArgument(0));
        when(consultationRepository.findByAppointmentIdIn(anyCollection())).thenReturn(List.of());

        DoctorSessionQueueDto result = service.callNextPatient(doctorUserId, session.getId());

        assertEquals(AppointmentStatus.IN_CONSULTATION, onlineBooked.getStatus());
        assertEquals(1, result.session().nowServing());
        verify(consultationRepository).save(any(Consultation.class));
    }

    @Test
    void markCompletedLocksOpenConsultationReadOnly_BR09() {
        ChannelSession session = sampleSession(SessionType.ONLINE, SessionStatus.IN_PROGRESS);
        UUID doctorUserId = session.getDoctor().getUser().getId();
        Appointment inConsultation = sampleAppointment(session, 1, AppointmentStatus.IN_CONSULTATION);

        Consultation openConsultation = new Consultation();
        openConsultation.setId(UUID.randomUUID());
        openConsultation.setAppointment(inConsultation);
        openConsultation.setDoctor(session.getDoctor());
        openConsultation.setReadOnly(false);

        when(sessionRepository.findWithDetailsById(session.getId())).thenReturn(Optional.of(session));
        when(appointmentRepository.findWithDetailsById(inConsultation.getId())).thenReturn(Optional.of(inConsultation));
        when(appointmentRepository.save(any(Appointment.class))).thenAnswer(inv -> inv.getArgument(0));
        when(consultationRepository.findByAppointmentId(inConsultation.getId()))
                .thenReturn(Optional.of(openConsultation));
        when(consultationRepository.save(any(Consultation.class))).thenAnswer(inv -> inv.getArgument(0));
        when(appointmentRepository.findQueueBySessionId(session.getId())).thenReturn(List.of(inConsultation));
        when(consultationRepository.findByAppointmentIdIn(anyCollection())).thenReturn(List.of(openConsultation));

        service.markCompleted(doctorUserId, session.getId(), inConsultation.getId());

        assertEquals(AppointmentStatus.COMPLETED, inConsultation.getStatus());
        assertTrue(openConsultation.isReadOnly());
        assertNotNull(openConsultation.getEndedAt());
    }

    @Test
    void endSessionRejectsWhenPatientStillInConsultation() {
        ChannelSession session = sampleSession(SessionType.PHYSICAL, SessionStatus.IN_PROGRESS);
        UUID doctorUserId = session.getDoctor().getUser().getId();
        Appointment active = sampleAppointment(session, 1, AppointmentStatus.IN_CONSULTATION);

        when(sessionRepository.findWithDetailsById(session.getId())).thenReturn(Optional.of(session));
        when(appointmentRepository.findQueueBySessionId(session.getId())).thenReturn(List.of(active));

        ApiException ex = assertThrows(ApiException.class,
                () -> service.endSession(doctorUserId, session.getId()));
        assertEquals(HttpStatus.CONFLICT, ex.getStatus());
    }

    @Test
    void markNoShowUpdatesStatusFromBooked() {
        ChannelSession session = sampleSession(SessionType.PHYSICAL, SessionStatus.IN_PROGRESS);
        UUID doctorUserId = session.getDoctor().getUser().getId();
        Appointment booked = sampleAppointment(session, 2, AppointmentStatus.BOOKED);

        when(sessionRepository.findWithDetailsById(session.getId())).thenReturn(Optional.of(session));
        when(appointmentRepository.findWithDetailsById(booked.getId())).thenReturn(Optional.of(booked));
        when(appointmentRepository.save(any(Appointment.class))).thenAnswer(inv -> inv.getArgument(0));
        when(consultationRepository.findByAppointmentId(booked.getId())).thenReturn(Optional.empty());
        when(appointmentRepository.findQueueBySessionId(session.getId())).thenReturn(List.of(booked));
        when(consultationRepository.findByAppointmentIdIn(anyCollection())).thenReturn(List.of());

        service.markNoShow(doctorUserId, session.getId(), booked.getId());

        assertEquals(AppointmentStatus.NO_SHOW, booked.getStatus());
    }

    private ChannelSession sampleSession(SessionType type, SessionStatus status) {
        UserAccount doctorUser = new UserAccount();
        doctorUser.setId(UUID.randomUUID());
        doctorUser.setFullName("Dr. Nimal Silva");

        Specialisation spec = new Specialisation();
        spec.setId(UUID.randomUUID());
        spec.setName("Cardiology");

        Doctor doctor = new Doctor();
        doctor.setId(UUID.randomUUID());
        doctor.setUser(doctorUser);
        doctor.setSpecialisation(spec);
        doctor.setActive(true);

        ChannelSession session = new ChannelSession();
        session.setId(UUID.randomUUID());
        session.setDoctor(doctor);
        if (type == SessionType.PHYSICAL) {
            Room room = new Room();
            room.setId(UUID.randomUUID());
            room.setName("Room 101");
            session.setRoom(room);
        }
        session.setSessionDate(LocalDate.now(ChannelSessionService.COLOMBO_ZONE));
        session.setStartTime(LocalTime.of(9, 0));
        session.setEndTime(LocalTime.of(12, 0));
        session.setSessionType(type);
        session.setMaxPatients(20);
        session.setMinutesPerPatient(10);
        session.setFee(new BigDecimal("3500.00"));
        session.setStatus(status);
        return session;
    }

    private Appointment sampleAppointment(ChannelSession session, int number, AppointmentStatus status) {
        UserAccount patientUser = new UserAccount();
        patientUser.setId(UUID.randomUUID());
        patientUser.setFullName("Patient " + number);

        Patient patient = new Patient();
        patient.setId(UUID.randomUUID());
        patient.setUser(patientUser);

        Appointment appointment = new Appointment();
        appointment.setId(UUID.randomUUID());
        appointment.setSession(session);
        appointment.setPatient(patient);
        appointment.setAppointmentNumber(number);
        appointment.setAppointmentType(session.getSessionType());
        appointment.setStatus(status);
        appointment.setPaymentStatus(PaymentStatus.PAID);
        appointment.setEstimatedTime(LocalTime.of(9, 0).plusMinutes((long) (number - 1) * 10));
        appointment.setBookingReference("MC-2026-" + number);
        appointment.setReasonForVisit("Chest discomfort follow-up");
        return appointment;
    }
}


================================================================================
FILE: backend/src/test/java/com/medichannel/service/ManagerCatalogCacheEvictionTest.java
================================================================================

package com.medichannel.service;

import com.medichannel.config.CacheConfig;
import com.medichannel.dto.manager.SpecialisationRequest;
import com.medichannel.entity.Doctor;
import com.medichannel.entity.Specialisation;
import com.medichannel.entity.UserAccount;
import com.medichannel.repository.DoctorRepository;
import com.medichannel.repository.NoticeRepository;
import com.medichannel.repository.RoomRepository;
import com.medichannel.repository.SpecialisationRepository;
import com.medichannel.repository.UserAccountRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.Cache;
import org.springframework.cache.CacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;
import org.springframework.context.support.PropertySourcesPlaceholderConfigurer;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@SpringJUnitConfig(classes = ManagerCatalogCacheEvictionTest.TestConfig.class)
@TestPropertySource(properties = "medichannel.cache.public-ttl-seconds=60")
class ManagerCatalogCacheEvictionTest {

    @Configuration
    @Import({
            CacheConfig.class,
            PublicDoctorCatalogCache.class,
            PublicCatalogService.class,
            ManagerCatalogService.class
    })
    static class TestConfig {
        @Bean
        static PropertySourcesPlaceholderConfigurer propertySourcesPlaceholderConfigurer() {
            return new PropertySourcesPlaceholderConfigurer();
        }

        @Bean
        SpecialisationRepository specialisationRepository() {
            return Mockito.mock(SpecialisationRepository.class);
        }

        @Bean
        RoomRepository roomRepository() {
            return Mockito.mock(RoomRepository.class);
        }

        @Bean
        DoctorRepository doctorRepository() {
            return Mockito.mock(DoctorRepository.class);
        }

        @Bean
        UserAccountRepository userAccountRepository() {
            return Mockito.mock(UserAccountRepository.class);
        }

        @Bean
        NoticeRepository noticeRepository() {
            return Mockito.mock(NoticeRepository.class);
        }
    }

    @Autowired
    private PublicCatalogService publicCatalogService;
    @Autowired
    private ManagerCatalogService managerCatalogService;
    @Autowired
    private CacheManager cacheManager;
    @Autowired
    private SpecialisationRepository specialisationRepository;
    @Autowired
    private DoctorRepository doctorRepository;

    @BeforeEach
    void clearCachesAndMocks() {
        cacheManager.getCacheNames().forEach(name -> {
            Cache cache = cacheManager.getCache(name);
            if (cache != null) {
                cache.clear();
            }
        });
        Mockito.reset(specialisationRepository, doctorRepository);
    }

    @Test
    void creatingSpecialisationEvictsPublicSpecialisationsCache() {
        Specialisation spec = new Specialisation();
        spec.setId(UUID.randomUUID());
        spec.setName("Cardiology");
        spec.setActive(true);

        when(specialisationRepository.findByActiveTrueOrderByNameAsc()).thenReturn(List.of(spec));
        when(specialisationRepository.findByNameIgnoreCase("Neurology")).thenReturn(Optional.empty());
        when(specialisationRepository.save(any(Specialisation.class))).thenAnswer(inv -> {
            Specialisation saved = inv.getArgument(0);
            saved.setId(UUID.randomUUID());
            return saved;
        });

        // First two calls hit DB only once (second call served from cache)
        publicCatalogService.listSpecialisations();
        publicCatalogService.listSpecialisations();
        verify(specialisationRepository, times(1)).findByActiveTrueOrderByNameAsc();

        // Mutation triggers @CacheEvict
        managerCatalogService.createSpecialisation(new SpecialisationRequest("Neurology", "Brain and nerves"));

        // Next read queries DB again
        publicCatalogService.listSpecialisations();
        verify(specialisationRepository, times(2)).findByActiveTrueOrderByNameAsc();
    }

    @Test
    void updatingDoctorStatusEvictsPublicDoctorsCache() {
        UUID doctorId = UUID.randomUUID();
        UserAccount user = new UserAccount();
        user.setId(UUID.randomUUID());
        user.setFullName("Dr. Ruwan Perera");
        user.setEmail("dr.ruwan@lankacare.lk");

        Specialisation spec = new Specialisation();
        spec.setId(UUID.randomUUID());
        spec.setName("Dermatology");

        Doctor doctor = new Doctor();
        doctor.setId(doctorId);
        doctor.setUser(user);
        doctor.setSpecialisation(spec);
        doctor.setSlmcNumber("SLMC-99887");
        doctor.setQualifications("MBBS, MD");
        doctor.setConsultationFee(new BigDecimal("2800.00"));
        doctor.setActive(true);

        when(doctorRepository.findPublicCatalog(null)).thenReturn(List.of(doctor));
        when(doctorRepository.findWithDetailsById(doctorId)).thenReturn(Optional.of(doctor));
        when(doctorRepository.save(any(Doctor.class))).thenAnswer(inv -> inv.getArgument(0));

        // First two calls hit DB only once
        publicCatalogService.listDoctors(null);
        publicCatalogService.listDoctors(null);
        verify(doctorRepository, times(1)).findPublicCatalog(null);

        // Mutation triggers @CacheEvict
        managerCatalogService.updateDoctorStatus(doctorId, false);

        // Next read queries DB again
        publicCatalogService.listDoctors(null);
        verify(doctorRepository, times(2)).findPublicCatalog(null);
    }
}


================================================================================
FILE: backend/src/test/java/com/medichannel/service/ManagerCatalogServiceTest.java
================================================================================

package com.medichannel.service;

import com.medichannel.dto.manager.DoctorCreateRequest;
import com.medichannel.dto.manager.DoctorResponse;
import com.medichannel.dto.manager.RoomRequest;
import com.medichannel.dto.manager.SpecialisationRequest;
import com.medichannel.entity.Doctor;
import com.medichannel.entity.Room;
import com.medichannel.entity.Specialisation;
import com.medichannel.entity.UserAccount;
import com.medichannel.enums.Role;
import com.medichannel.exception.ApiException;
import com.medichannel.repository.DoctorRepository;
import com.medichannel.repository.RoomRepository;
import com.medichannel.repository.SpecialisationRepository;
import com.medichannel.repository.UserAccountRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;

import java.math.BigDecimal;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ManagerCatalogServiceTest {

    @Mock
    private SpecialisationRepository specialisationRepository;
    @Mock
    private RoomRepository roomRepository;
    @Mock
    private DoctorRepository doctorRepository;
    @Mock
    private UserAccountRepository userAccountRepository;

    private ManagerCatalogService service;

    @BeforeEach
    void setUp() {
        service = new ManagerCatalogService(
                specialisationRepository,
                roomRepository,
                doctorRepository,
                userAccountRepository
        );
    }

    @Test
    void createSpecialisationRejectsDuplicateNameWith409() {
        Specialisation existing = new Specialisation();
        existing.setName("Cardiology");
        when(specialisationRepository.findByNameIgnoreCase("Cardiology")).thenReturn(Optional.of(existing));

        ApiException ex = assertThrows(ApiException.class,
                () -> service.createSpecialisation(new SpecialisationRequest("Cardiology", "Heart care")));

        assertEquals(HttpStatus.CONFLICT, ex.getStatus());
    }

    @Test
    void createRoomRejectsDuplicateNameWith409() {
        Room existing = new Room();
        existing.setName("Room 101");
        when(roomRepository.findByNameIgnoreCase("Room 101")).thenReturn(Optional.of(existing));

        ApiException ex = assertThrows(ApiException.class,
                () -> service.createRoom(new RoomRequest("Room 101", "1st Floor")));

        assertEquals(HttpStatus.CONFLICT, ex.getStatus());
    }

    @Test
    void createDoctorNormalizesSlmcAndSavesProfile() {
        UUID userId = UUID.randomUUID();
        UUID specId = UUID.randomUUID();

        UserAccount doctorUser = new UserAccount();
        doctorUser.setId(userId);
        doctorUser.setRole(Role.DOCTOR);
        doctorUser.setEmail("dr.silva@lankacare.lk");
        doctorUser.setFullName("Dr. Nimal Silva");

        Specialisation spec = new Specialisation();
        spec.setId(specId);
        spec.setName("Cardiology");
        spec.setActive(true);

        when(userAccountRepository.findById(userId)).thenReturn(Optional.of(doctorUser));
        when(doctorRepository.existsByUserId(userId)).thenReturn(false);
        when(specialisationRepository.findById(specId)).thenReturn(Optional.of(spec));
        when(doctorRepository.findBySlmcNumberIgnoreCase("SLMC-45678")).thenReturn(Optional.empty());
        when(userAccountRepository.save(any(UserAccount.class))).thenAnswer(inv -> inv.getArgument(0));
        when(doctorRepository.save(any(Doctor.class))).thenAnswer(inv -> {
            Doctor saved = inv.getArgument(0);
            saved.setId(UUID.randomUUID());
            return saved;
        });

        DoctorCreateRequest request = new DoctorCreateRequest(
                userId,
                "Dr. Nimal Silva",
                specId,
                "45678",
                "MBBS, MD (Colombo)",
                new BigDecimal("3500.00"),
                "Senior Consultant Cardiologist"
        );

        DoctorResponse response = service.createDoctor(request);

        assertEquals("SLMC-45678", response.slmcNumber());
        assertEquals("Cardiology", response.specialisationName());
        assertEquals(new BigDecimal("3500.00"), response.consultationFee());
    }

    @Test
    void createDoctorRejectsNonDoctorUserAccountWith400() {
        UUID userId = UUID.randomUUID();
        UserAccount customer = new UserAccount();
        customer.setId(userId);
        customer.setRole(Role.CUSTOMER);

        when(userAccountRepository.findById(userId)).thenReturn(Optional.of(customer));

        DoctorCreateRequest request = new DoctorCreateRequest(
                userId,
                "Kasun Perera",
                UUID.randomUUID(),
                "SLMC-12345",
                "MBBS",
                new BigDecimal("2500.00"),
                null
        );

        ApiException ex = assertThrows(ApiException.class, () -> service.createDoctor(request));
        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatus());
    }

    @Test
    void updateDoctorStatusDeactivatesWithoutDeletingRecord() {
        UUID doctorId = UUID.randomUUID();

        UserAccount user = new UserAccount();
        user.setId(UUID.randomUUID());
        user.setFullName("Dr. Anoma Fernando");
        user.setEmail("dr.anoma@lankacare.lk");

        Specialisation spec = new Specialisation();
        spec.setId(UUID.randomUUID());
        spec.setName("Paediatrics");

        Doctor doctor = new Doctor();
        doctor.setId(doctorId);
        doctor.setUser(user);
        doctor.setSpecialisation(spec);
        doctor.setSlmcNumber("SLMC-22334");
        doctor.setQualifications("MBBS, DCH");
        doctor.setConsultationFee(new BigDecimal("3000.00"));
        doctor.setActive(true);

        when(doctorRepository.findWithDetailsById(doctorId)).thenReturn(Optional.of(doctor));
        when(doctorRepository.save(any(Doctor.class))).thenAnswer(inv -> inv.getArgument(0));

        DoctorResponse response = service.updateDoctorStatus(doctorId, false);

        assertFalse(response.active());
        verify(doctorRepository).save(doctor);
    }
}


================================================================================
FILE: backend/src/test/java/com/medichannel/service/PublicCatalogServiceCacheTest.java
================================================================================

package com.medichannel.service;

import com.medichannel.config.CacheConfig;
import com.medichannel.dto.catalog.PublicDoctorDto;
import com.medichannel.entity.Doctor;
import com.medichannel.entity.Specialisation;
import com.medichannel.entity.UserAccount;
import com.medichannel.repository.DoctorRepository;
import com.medichannel.repository.NoticeRepository;
import com.medichannel.repository.SpecialisationRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.context.TestPropertySource;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@SpringBootTest(classes = {
        CacheConfig.class,
        PublicDoctorCatalogCache.class,
        PublicCatalogService.class
})
@TestPropertySource(properties = {
        "medichannel.cache.public-ttl-seconds=120"
})
class PublicCatalogServiceCacheTest {

    @MockBean
    private DoctorRepository doctorRepository;

    @MockBean
    private SpecialisationRepository specialisationRepository;

    @MockBean
    private NoticeRepository noticeRepository;

    @Autowired
    private PublicCatalogService publicCatalogService;

    private Doctor buildMockDoctor(UUID id, String fullName, UUID specId, String specName) {
        UserAccount user = new UserAccount();
        user.setId(UUID.randomUUID());
        user.setFullName(fullName);

        Specialisation spec = new Specialisation();
        spec.setId(specId);
        spec.setName(specName);

        Doctor doctor = new Doctor();
        doctor.setId(id);
        doctor.setUser(user);
        doctor.setSpecialisation(spec);
        doctor.setQualifications("MBBS, MD");
        doctor.setConsultationFee(new BigDecimal("3000.00"));
        doctor.setBio("Consultant specialist");
        return doctor;
    }

    @Test
    @DisplayName("searchDoctors caches query, uses separate keys per specialisation, and honors eviction")
    void testSearchDoctorsCachingAndEviction() {
        UUID specCardiology = UUID.randomUUID();
        UUID specDermatology = UUID.randomUUID();

        Doctor doctor1 = buildMockDoctor(UUID.randomUUID(), "Dr. Kavindu Perera", specCardiology, "Cardiology");
        Doctor doctor2 = buildMockDoctor(UUID.randomUUID(), "Dr. Nimali Silva", specDermatology, "Dermatology");

        when(doctorRepository.findPublicCatalog(specCardiology)).thenReturn(List.of(doctor1));
        when(doctorRepository.findPublicCatalog(specDermatology)).thenReturn(List.of(doctor2));

        // 1. First call for Cardiology - repository should be invoked
        List<PublicDoctorDto> result1 = publicCatalogService.searchDoctors(specCardiology, null);
        assertEquals(1, result1.size());
        assertEquals("Dr. Kavindu Perera", result1.get(0).fullName());
        verify(doctorRepository, times(1)).findPublicCatalog(specCardiology);

        // 2. Second call for Cardiology with filter - cache hit, repository NOT invoked again
        List<PublicDoctorDto> result2 = publicCatalogService.searchDoctors(specCardiology, "Kavindu");
        assertEquals(1, result2.size());
        assertEquals("Dr. Kavindu Perera", result2.get(0).fullName());
        verify(doctorRepository, times(1)).findPublicCatalog(specCardiology);

        // 3. Call for Dermatology - different key, repository invoked for Dermatology
        List<PublicDoctorDto> result3 = publicCatalogService.searchDoctors(specDermatology, null);
        assertEquals(1, result3.size());
        assertEquals("Dr. Nimali Silva", result3.get(0).fullName());
        verify(doctorRepository, times(1)).findPublicCatalog(specDermatology);

        // 4. Evict public catalog cache
        publicCatalogService.evictPublicCatalog();

        // 5. Subsequent call for Cardiology after eviction - cache miss, repository invoked 2nd time
        List<PublicDoctorDto> result4 = publicCatalogService.searchDoctors(specCardiology, null);
        assertEquals(1, result4.size());
        verify(doctorRepository, times(2)).findPublicCatalog(specCardiology);
    }
}


================================================================================
FILE: backend/src/test/java/com/medichannel/validation/SlmcNumberValidatorTest.java
================================================================================

package com.medichannel.validation;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SlmcNumberValidatorTest {

    private final SlmcNumberValidator validator = new SlmcNumberValidator();

    @Test
    void acceptsValidSriLankanSlmcFormats() {
        assertTrue(validator.isValid("SLMC-12345", null));
        assertTrue(validator.isValid("slmc-123456", null));
        assertTrue(validator.isValid("SLMC 1234", null));
        assertTrue(validator.isValid("12345", null));
    }

    @Test
    void rejectsInvalidSlmcFormats() {
        assertFalse(validator.isValid(null, null));
        assertFalse(validator.isValid("", null));
        assertFalse(validator.isValid("123", null));
        assertFalse(validator.isValid("1234567", null));
        assertFalse(validator.isValid("ABC-12345", null));
    }
}


================================================================================
FILE: backend/src/test/resources/application-test.yml
================================================================================

# ==============================================================================
# FAKE TEST-ONLY CONFIGURATION
# These values are exclusively for unit and integration testing.
# They are clearly fake placeholders and MUST NEVER be used in production.
# ==============================================================================
spring:
  application:
    name: medichannel-api-test
  datasource:
    url: jdbc:postgresql://localhost:5432/medichannel?sslmode=disable
    username: postgres
    password: TEST_ONLY_DATABASE_PASSWORD_NOT_REAL
  jpa:
    hibernate:
      ddl-auto: none

medichannel:
  jwt:
    # 64-character fake JWT secret for tests
    secret: TEST_ONLY_JWT_SECRET_KEY_FOR_UNIT_TESTS_MUST_BE_AT_LEAST_32_BYTES_LONG_123456
    expiration-ms: 3600000
  crypto:
    # Base64 of 32 ASCII bytes "01234567890123456789012345678901" (clearly fake test key)
    aes-key: MDEyMzQ1Njc4OTAxMjM0NTY3ODkwMTIzNDU2Nzg5MDE=
    hmac-key: MDEyMzQ1Njc4OTAxMjM0NTY3ODkwMTIzNDU2Nzg5MDE=
  cors:
    allowed-origin: http://localhost:3000
  admin:
    email: testadmin@lankacare.lk
    password: TestAdminPassword#2026
    full-name: Test Administrator
  seed:
    demo: false
    password: ""


================================================================================
FILE: backend/src/test/resources/application.yml
================================================================================

# ==============================================================================
# FAKE TEST-ONLY CONFIGURATION
# These values are exclusively for unit and integration testing.
# They are clearly fake placeholders and MUST NEVER be used in production.
# ==============================================================================
spring:
  application:
    name: medichannel-api-test
  datasource:
    url: jdbc:postgresql://localhost:5432/medichannel?sslmode=disable
    username: postgres
    password: TEST_ONLY_DATABASE_PASSWORD_NOT_REAL
  jpa:
    hibernate:
      ddl-auto: none

medichannel:
  jwt:
    # 64-character fake JWT secret for tests
    secret: TEST_ONLY_JWT_SECRET_KEY_FOR_UNIT_TESTS_MUST_BE_AT_LEAST_32_BYTES_LONG_123456
    expiration-ms: 3600000
  crypto:
    # Base64 of 32 ASCII bytes "01234567890123456789012345678901" (clearly fake test key)
    aes-key: MDEyMzQ1Njc4OTAxMjM0NTY3ODkwMTIzNDU2Nzg5MDE=
    hmac-key: MDEyMzQ1Njc4OTAxMjM0NTY3ODkwMTIzNDU2Nzg5MDE=
  cors:
    allowed-origin: http://localhost:3000
  admin:
    email: testadmin@lankacare.lk
    password: TestAdminPassword#2026
    full-name: Test Administrator
  seed:
    demo: false
    password: ""


================================================================================
FILE: database/schema.sql
================================================================================

-- MediChannel PostgreSQL schema
-- Time zone: Asia/Colombo. Money: NUMERIC. Historical rows are never deleted (BR-11).
-- Encrypted columns store AES-256-GCM ciphertext (random IV per value).
-- email_hmac / nic_hmac store HMAC-SHA256 of the normalised plaintext for lookup.

CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TABLE users (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email_encrypted         TEXT NOT NULL,
    email_hmac              VARCHAR(64) NOT NULL,
    password_hash           VARCHAR(100) NOT NULL,
    role                    VARCHAR(20) NOT NULL,
    full_name_encrypted     TEXT NOT NULL,
    is_active               BOOLEAN NOT NULL DEFAULT TRUE,
    must_change_password    BOOLEAN NOT NULL DEFAULT FALSE,
    failed_login_attempts   INTEGER NOT NULL DEFAULT 0,
    locked_until            TIMESTAMPTZ,
    last_login_at           TIMESTAMPTZ,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_users_role CHECK (role IN ('CUSTOMER', 'DOCTOR', 'MANAGER', 'ADMIN')),
    CONSTRAINT chk_users_failed_attempts CHECK (failed_login_attempts >= 0),
    CONSTRAINT uq_users_email_hmac UNIQUE (email_hmac)
);

CREATE TABLE patients (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id             UUID NOT NULL REFERENCES users (id),
    nic_encrypted       TEXT NOT NULL,
    nic_hmac            VARCHAR(64) NOT NULL,
    date_of_birth_encrypted TEXT NOT NULL,
    gender              VARCHAR(20) NOT NULL,
    phone_encrypted     TEXT NOT NULL,
    address_encrypted   TEXT NOT NULL,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_patients_user UNIQUE (user_id),
    CONSTRAINT uq_patients_nic_hmac UNIQUE (nic_hmac),
    CONSTRAINT chk_patients_gender CHECK (gender IN ('MALE', 'FEMALE', 'OTHER'))
);

CREATE TABLE specialisations (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(80) NOT NULL,
    description     TEXT,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_specialisations_name UNIQUE (name)
);

CREATE TABLE doctors (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id                 UUID NOT NULL REFERENCES users (id),
    specialisation_id       UUID NOT NULL REFERENCES specialisations (id),
    slmc_number             VARCHAR(30) NOT NULL,
    qualifications          TEXT NOT NULL,
    consultation_fee        NUMERIC(12, 2) NOT NULL,
    bio                     TEXT,
    is_active               BOOLEAN NOT NULL DEFAULT TRUE,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_doctors_user UNIQUE (user_id),
    CONSTRAINT uq_doctors_slmc UNIQUE (slmc_number),
    CONSTRAINT chk_doctors_fee CHECK (consultation_fee >= 0)
);

CREATE TABLE rooms (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(40) NOT NULL,
    location        VARCHAR(120),
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_rooms_name UNIQUE (name)
);

CREATE TABLE sessions (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    doctor_id               UUID NOT NULL REFERENCES doctors (id),
    room_id                 UUID REFERENCES rooms (id),
    session_date            DATE NOT NULL,
    start_time              TIME NOT NULL,
    end_time                TIME NOT NULL,
    session_type            VARCHAR(20) NOT NULL,
    max_patients            INTEGER NOT NULL,
    minutes_per_patient     INTEGER NOT NULL,
    fee                     NUMERIC(12, 2) NOT NULL,
    delay_minutes           INTEGER NOT NULL DEFAULT 0,
    status                  VARCHAR(20) NOT NULL DEFAULT 'SCHEDULED',
    now_serving             INTEGER,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_sessions_type CHECK (session_type IN ('PHYSICAL', 'ONLINE')),
    CONSTRAINT chk_sessions_status CHECK (status IN ('SCHEDULED', 'OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED')),
    CONSTRAINT chk_sessions_max_patients CHECK (max_patients BETWEEN 1 AND 60),
    CONSTRAINT chk_sessions_minutes CHECK (minutes_per_patient BETWEEN 5 AND 30),
    CONSTRAINT chk_sessions_fee CHECK (fee >= 0),
    CONSTRAINT chk_sessions_delay CHECK (delay_minutes >= 0),
    CONSTRAINT chk_sessions_time CHECK (end_time > start_time),
    CONSTRAINT chk_sessions_physical_room CHECK (
        (session_type = 'PHYSICAL' AND room_id IS NOT NULL)
        OR (session_type = 'ONLINE' AND room_id IS NULL)
    )
);

ALTER TABLE sessions ADD CONSTRAINT no_overlapping_doctor_sessions
    EXCLUDE USING gist (doctor_id WITH =, tsrange(session_date + start_time, session_date + end_time) WITH &&)
    WHERE (status <> 'CANCELLED');

ALTER TABLE sessions ADD CONSTRAINT no_overlapping_room_sessions
    EXCLUDE USING gist (room_id WITH =, tsrange(session_date + start_time, session_date + end_time) WITH &&)
    WHERE (status <> 'CANCELLED' AND room_id IS NOT NULL);

CREATE TABLE appointments (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id              UUID NOT NULL REFERENCES sessions (id),
    patient_id              UUID NOT NULL REFERENCES patients (id),
    appointment_number      INTEGER NOT NULL,
    appointment_type        VARCHAR(20) NOT NULL,
    reason_encrypted        TEXT NOT NULL,
    status                  VARCHAR(30) NOT NULL DEFAULT 'BOOKED',
    payment_status          VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    payment_method          VARCHAR(20),
    estimated_time          TIME NOT NULL,
    booking_reference       VARCHAR(20) NOT NULL,
    cancelled_at            TIMESTAMPTZ,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_appointments_number UNIQUE (session_id, appointment_number),
    CONSTRAINT uq_appointments_reference UNIQUE (booking_reference),
    CONSTRAINT chk_appointments_number CHECK (appointment_number >= 1),
    CONSTRAINT chk_appointments_type CHECK (appointment_type IN ('PHYSICAL', 'ONLINE')),
    CONSTRAINT chk_appointments_status CHECK (status IN (
        'BOOKED', 'ARRIVED', 'IN_CONSULTATION', 'COMPLETED', 'NO_SHOW', 'CANCELLED'
    )),
    CONSTRAINT chk_appointments_payment_status CHECK (payment_status IN ('PENDING', 'PAID')),
    CONSTRAINT chk_appointments_payment_method CHECK (
        payment_method IS NULL OR payment_method IN ('CASH', 'CARD')
    )
);

-- BR-04: one active appointment per patient per session (history rows may remain)
CREATE UNIQUE INDEX uq_appointments_active_patient
    ON appointments (session_id, patient_id)
    WHERE status IN ('BOOKED', 'ARRIVED', 'IN_CONSULTATION');

CREATE TABLE consultations (
    id                          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    appointment_id              UUID NOT NULL REFERENCES appointments (id),
    doctor_id                   UUID NOT NULL REFERENCES doctors (id),
    diagnosis_encrypted         TEXT,
    advice_encrypted            TEXT,
    prescription_encrypted      TEXT,
    is_read_only                BOOLEAN NOT NULL DEFAULT FALSE,
    started_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ended_at                    TIMESTAMPTZ,
    created_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_consultations_appointment UNIQUE (appointment_id)
);

CREATE TABLE chat_messages (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    consultation_id         UUID NOT NULL REFERENCES consultations (id),
    sender_user_id          UUID NOT NULL REFERENCES users (id),
    body_encrypted          TEXT NOT NULL,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_chat_body_not_blank CHECK (length(body_encrypted) > 0)
);

CREATE TABLE notifications (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id                 UUID NOT NULL REFERENCES users (id),
    notification_type       VARCHAR(40) NOT NULL,
    title                   VARCHAR(160) NOT NULL,
    body                    TEXT NOT NULL,
    is_read                 BOOLEAN NOT NULL DEFAULT FALSE,
    session_id              UUID REFERENCES sessions (id),
    appointment_id          UUID REFERENCES appointments (id),
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_notifications_type CHECK (notification_type IN (
        'CALLED', 'THREE_AWAY', 'SESSION_DELAYED', 'SESSION_CANCELLED', 'CONSULTATION_STARTED'
    ))
);

CREATE TABLE feedback (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    appointment_id          UUID NOT NULL REFERENCES appointments (id),
    patient_id              UUID NOT NULL REFERENCES patients (id),
    doctor_id               UUID NOT NULL REFERENCES doctors (id),
    rating                  INTEGER NOT NULL,
    comment                 TEXT,
    status                  VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_feedback_appointment UNIQUE (appointment_id),
    CONSTRAINT chk_feedback_rating CHECK (rating BETWEEN 1 AND 5),
    CONSTRAINT chk_feedback_status CHECK (status IN ('PENDING', 'APPROVED', 'HIDDEN', 'DELETED'))
);

CREATE TABLE notices (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title                   VARCHAR(160) NOT NULL,
    body                    TEXT NOT NULL,
    is_published            BOOLEAN NOT NULL DEFAULT FALSE,
    published_at            TIMESTAMPTZ,
    created_by              UUID NOT NULL REFERENCES users (id),
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Immutable operational log. Never store medical plaintext here.
CREATE TABLE audit_logs (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id                 UUID REFERENCES users (id),
    action                  VARCHAR(80) NOT NULL,
    entity_type             VARCHAR(40) NOT NULL,
    entity_id               UUID,
    ip_address              VARCHAR(64),
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Trigger preventing UPDATE, DELETE or TRUNCATE on audit_logs
CREATE OR REPLACE FUNCTION prevent_audit_log_change() RETURNS trigger AS $$
BEGIN
    RAISE EXCEPTION 'audit_logs is immutable';
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_audit_logs_no_update ON audit_logs;
CREATE TRIGGER trg_audit_logs_no_update
    BEFORE UPDATE OR DELETE ON audit_logs
    FOR EACH ROW
    EXECUTE FUNCTION prevent_audit_log_change();

DROP TRIGGER IF EXISTS trg_audit_logs_no_truncate ON audit_logs;
CREATE TRIGGER trg_audit_logs_no_truncate
    BEFORE TRUNCATE ON audit_logs
    FOR EACH STATEMENT
    EXECUTE FUNCTION prevent_audit_log_change();

CREATE INDEX idx_sessions_doctor_date ON sessions (doctor_id, session_date);
CREATE INDEX idx_sessions_room_date ON sessions (room_id, session_date);
CREATE INDEX idx_appointments_session_status ON appointments (session_id, status);
CREATE INDEX idx_notifications_user_created ON notifications (user_id, created_at DESC);
CREATE INDEX idx_audit_logs_created ON audit_logs (created_at DESC);
CREATE INDEX idx_chat_messages_consultation ON chat_messages (consultation_id, created_at);

REVOKE UPDATE, DELETE, TRUNCATE ON audit_logs FROM PUBLIC;


================================================================================
FILE: database/seed-data.sql
================================================================================

-- Non-PII reference data. User/patient/clinical seed rows are created by
-- Spring DataSeeder so AES-256-GCM and HMAC-SHA256 are applied correctly.

INSERT INTO specialisations (id, name, description) VALUES
    ('11111111-1111-4111-8111-111111111001', 'Cardiology', 'Heart and vascular care'),
    ('11111111-1111-4111-8111-111111111002', 'Dermatology', 'Skin, hair and nail conditions'),
    ('11111111-1111-4111-8111-111111111003', 'ENT', 'Ear, nose and throat'),
    ('11111111-1111-4111-8111-111111111004', 'General Medicine', 'Adult general medical consultations'),
    ('11111111-1111-4111-8111-111111111005', 'Gynaecology', 'Women''s health'),
    ('11111111-1111-4111-8111-111111111006', 'Neurology', 'Brain and nerve disorders'),
    ('11111111-1111-4111-8111-111111111007', 'Orthopaedics', 'Bones, joints and sports injuries'),
    ('11111111-1111-4111-8111-111111111008', 'Paediatrics', 'Child health'),
    ('11111111-1111-4111-8111-111111111009', 'Psychiatry', 'Mental health consultations'),
    ('11111111-1111-4111-8111-111111111010', 'Radiology', 'Imaging review clinics'),
    ('11111111-1111-4111-8111-111111111011', 'Surgery', 'General surgical opinions'),
    ('11111111-1111-4111-8111-111111111012', 'Urology', 'Urinary and men''s health'),
    ('11111111-1111-4111-8111-111111111013', 'Ophthalmology', 'Eye care'),
    ('11111111-1111-4111-8111-111111111014', 'Pulmonology', 'Chest and lung clinics'),
    ('11111111-1111-4111-8111-111111111015', 'Endocrinology', 'Hormone and diabetes care')
ON CONFLICT (name) DO NOTHING;

INSERT INTO rooms (id, name, location) VALUES
    ('22222222-2222-4222-8222-222222222001', 'Room 101', 'Block A, Ground Floor'),
    ('22222222-2222-4222-8222-222222222002', 'Room 102', 'Block A, Ground Floor'),
    ('22222222-2222-4222-8222-222222222003', 'Room 201', 'Block B, First Floor'),
    ('22222222-2222-4222-8222-222222222004', 'Room 202', 'Block B, First Floor'),
    ('22222222-2222-4222-8222-222222222005', 'Paediatric Clinic', 'Block C, Ground Floor')
ON CONFLICT (name) DO NOTHING;


================================================================================
FILE: docker-compose.yml
================================================================================

services:
  postgres:
    image: postgres:16-alpine
    container_name: medichannel-postgres
    restart: unless-stopped
    environment:
      POSTGRES_DB: ${DATABASE_NAME:-medichannel}
      POSTGRES_USER: ${DATABASE_USERNAME:-medichannel}
      POSTGRES_PASSWORD: ${DATABASE_PASSWORD:?DATABASE_PASSWORD is required in .env}
      TZ: Asia/Colombo
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
      - ./database/schema.sql:/docker-entrypoint-initdb.d/01-schema.sql:ro
      - ./database/seed-data.sql:/docker-entrypoint-initdb.d/02-seed-data.sql:ro
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${DATABASE_USERNAME:-medichannel} -d ${DATABASE_NAME:-medichannel}"]
      interval: 5s
      timeout: 5s
      retries: 5

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: medichannel-backend
    restart: unless-stopped
    depends_on:
      postgres:
        condition: service_healthy
    environment:
      DATABASE_URL: ${DATABASE_URL:-jdbc:postgresql://postgres:5432/medichannel?sslmode=disable}
      DATABASE_USERNAME: ${DATABASE_USERNAME:-medichannel}
      DATABASE_PASSWORD: ${DATABASE_PASSWORD:?DATABASE_PASSWORD is required in .env}
      JWT_SECRET: ${JWT_SECRET:?JWT_SECRET is required in .env}
      JWT_EXPIRATION_MS: ${JWT_EXPIRATION_MS:-28800000}
      AES_256_KEY: ${AES_256_KEY:?AES_256_KEY is required in .env}
      HMAC_SHA256_KEY: ${HMAC_SHA256_KEY:?HMAC_SHA256_KEY is required in .env}
      FRONTEND_URL: ${FRONTEND_URL:-http://localhost:3000}
      ADMIN_EMAIL: ${ADMIN_EMAIL:-admin@lankacare.lk}
      ADMIN_PASSWORD: ${ADMIN_PASSWORD:?ADMIN_PASSWORD is required in .env}
      ADMIN_FULL_NAME: ${ADMIN_FULL_NAME:-System Administrator}
      SEED_DEMO: ${SEED_DEMO:-false}
      SEED_PASSWORD: ${SEED_PASSWORD:-}
      TZ: Asia/Colombo
    ports:
      - "8080:8080"

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    container_name: medichannel-frontend
    restart: unless-stopped
    depends_on:
      - backend
    environment:
      API_URL: ${API_URL:-http://backend:8080}
      COOKIE_SECURE: ${COOKIE_SECURE:-false}
      NODE_ENV: production
    ports:
      - "3000:3000"

volumes:
  pgdata:


================================================================================
FILE: docs/ai-usage-declaration.md
================================================================================

# Generative AI Usage Declaration

**Course**: IT404050 — Full Stack Development  
**Assignment**: Assignment 2 — Hospital Channelling and Appointment System (MediChannel)  
**Student Name**: [YOUR FULL NAME HERE]  
**Student Registration ID**: [YOUR IT NUMBER HERE, e.g., IT21XXXXXX]  
**Group Role**: Group Leader / Member 1 (Architecture, Security, Caching, Infrastructure)  
**Date**: November 2026  

---

## 1. AI Tools & Models Utilized

- **Tool(s)**: Google Antigravity (Powered by Gemini 2.5 / Claude 3.7 Sonnet)
- **Interface**: Antigravity Autonomous Agent IDE & Chat Assistant
- **Target Repository Component**: Monorepo Root, Backend Core Architecture (`backend/`), Database Security & Triggers (`database/`), Frontend Security Middleware & Cookie Handlers (`frontend/`)

---

## 2. Scope of AI Usage (Member 1 Domain)

AI assistance was selectively utilized to accelerate architectural design, cryptographic implementations, and security hardening under the guidance and verification of the author:

1. **Monorepo & Build Orchestration**:
   - Initial layout structuring for Next.js 15 App Router and Spring Boot 3.4.5 Maven multi-directory workspace.
   - Container configuration with `docker-compose.yml` and environment variable enforcement.
2. **Cryptographic Protection & JPA Converters**:
   - Designing the `AesGcmAttributeConverter` generating cryptographically random 12-byte IVs per field value with 128-bit authentication tags.
   - Implementing normalized deterministic HMAC-SHA256 search hashes (`HmacSha256Hasher`) for email and NIC lookups without exposing plaintext to database indexes.
3. **Authentication & Session Security**:
   - Spring Security 6 stateless JWT filter chain (`JwtAuthenticationFilter`) and Next.js Route Handlers issuing `HttpOnly`, `Secure`, `SameSite=Strict` cookies.
   - Account lockout enforcement (5 consecutive failed attempts triggering a 15-minute lock with timing-safe dummy BCrypt calculation).
   - Password change endpoint with bcrypt validation, reuse prevention, and `@Size(max = 72)` protection.
4. **Medical Privacy & Regulatory Safeguards**:
   - Implementing `MedicalPrivacyFilter` and `MedicalPrivacyGuard` blocking administrative roles (`ADMIN`, `MANAGER`) from accessing clinical consultation notes, chat, or medical files.
5. **Caching & Concurrency Hardening**:
   - Resolving Spring proxy self-invocation bug via dedicated `@Component` `PublicDoctorCatalogCache` with Caffeine cache.
   - Adding PostgreSQL row-level pessimistic locking helpers (`findByIdForUpdate`) and GIST exclusion constraints.
6. **Immutable Audit Logging**:
   - Writing PostgreSQL trigger functions (`prevent_audit_log_change`) that reject `UPDATE`, `DELETE`, and `TRUNCATE` operations on `audit_logs`.

---

## 3. Prompt Engineering Strategy & Iteration

- **Context-Specific Role Prompting**: Prompts specified the precise role (Group Leader / Member 1) and explicit project boundaries to prevent unauthorized implementation of feature modules assigned to Members 2, 3, 4, and 5.
- **Fail-Fast Security Specifications**: Explicitly instructed the model to avoid committing secrets, removing hard-coded defaults, and validating configuration variables at application bootstrap.
- **Verification Driven Development**: Every AI-generated component was required to be accompanied by automated unit tests or PostgreSQL verification queries prior to acceptance.

---

## 4. Verification & Validation Methods

All code generated or refined by AI was rigorously tested and verified through independent manual and automated methods:

1. **Automated Unit & Integration Test Suites**:
   - 37 automated backend tests executed via Maven Surefire (including `SecurityIntegrationTest`, `AuthServiceTest`, `PublicCatalogServiceCacheTest`, `GlobalExceptionHandlerTest`, `AesGcmAttributeConverterTest`, `EncryptionServiceTest`, `HmacSha256HasherTest`).
   - Frontend Next.js production build (`npm run build`) ensuring zero TypeScript compilation or route typing errors.
2. **Live Database Triggers & Exclusion Testing**:
   - Verified audit log immutability via `psql` executing `UPDATE` and `DELETE` on `audit_logs` and confirming `ERROR: audit_logs is immutable`.
   - Verified schedule exclusion constraints rejecting overlapping doctor sessions using `btree_gist` and `tsrange`.
3. **Static Secret Scanning**:
   - Scanned the entire git repository using `git grep` regex patterns to ensure zero committed secrets or realistic credentials.

---

## 5. Author Reflection on Learning

Through this assignment, I learned:
- How AES-256 in Galois/Counter Mode (GCM) differs fundamentally from CBC and ECB, specifically why a fresh initialization vector is mandatory for every single plaintext encryption to prevent ciphertext difference attacks.
- Why deterministic blind indexing using HMAC-SHA256 with an independent pepper key is essential for performing exact match database queries on encrypted data without storing plaintext.
- The mechanics of Spring AOP proxying and why calling an `@Cacheable` method from within the same class bypasses the interceptor proxy, requiring dedicated cache delegate components.
- How to coordinate cross-functional boundaries in a team project so that shared security infrastructure, row-level locking, and immutable audit logs seamlessly support subsequent business logic developed by team members.

---

**Student Signature**: ________________________  
**Date**: November 2026


================================================================================
FILE: docs/architecture.md
================================================================================

# MediChannel — Monorepo Architecture & Security Reference

## 1. System Architecture & Boundaries

```
Hospital Channelling and Appointment System/
├── backend/            # Spring Boot 3.4.5 (Java 21) REST API & STOMP WebSockets (Port 8080)
├── frontend/           # Next.js 15 (App Router, TypeScript) (Port 3000)
├── database/           # PostgreSQL 16+ Schema, Constraints & Seed Migration Scripts
└── docs/               # System documentation, security evidence & verification checklists
    ├── architecture.md
    ├── erd.md
    ├── pgadmin-setup-guide.md
    ├── websocket-security-contract.md
    ├── ai-usage-declaration.md
    ├── security-evidence-checklist.md
    └── audit-log-immutability-verification.md
```

### 1.1 Technology Stack & Standardized Versions
- **Java**: 21 LTS
- **Spring Boot**: 3.4.5
- **Database**: PostgreSQL 16+ (tested on PostgreSQL 16 and 18 with `pgcrypto` and `btree_gist`)
- **Frontend Framework**: Next.js 15 (React 19, TypeScript)
- **Standardized Backend Port**: `8080` (HTTP)
- **Standardized Frontend Port**: `3000` (HTTP)

---

## 2. Core Security & Privacy Implementation (Criteria C, D, I)

### 2.1 AES-256-GCM JPA AttributeConverter
All sensitive personal identifiable information (PII) and clinical data are encrypted at rest using AES-256 in Galois/Counter Mode (GCM).
- **IV Generation**: A fresh, cryptographically strong 12-byte initialization vector (`iv`) is generated via `SecureRandom` for each individual field value.
- **Authentication Tag**: 128-bit authentication tag guarantees confidentiality and integrity.
- **Stored Binary Representation**: `Base64(IV [12 bytes] || Ciphertext || AuthTag [16 bytes])`.
- **Protected Fields**:
  - `UserAccount.fullName`
  - `UserAccount.email`
  - `Patient.nic`, `Patient.dateOfBirth`, `Patient.phone`, `Patient.address`
  - `Appointment.reasonForVisit`
  - `Consultation.diagnosis`, `Consultation.advice`, `Consultation.prescription`
  - `ChatMessage.body`

### 2.2 Blind Indexing with HMAC-SHA256
Because AES-256-GCM produces non-deterministic ciphertext for identical plaintexts, database uniqueness and lookups are performed using deterministic HMAC-SHA256 hashes:
- `UserAccount.emailHmac` on normalized (trimmed, lowercase) email.
- `Patient.nicHmac` on normalized (trimmed, uppercase) NIC.

### 2.3 Account Lockout Mechanism
- **Threshold**: 5 consecutive failed login attempts within an active window.
- **Lockout Duration**: 15 minutes (`locked_until`).
- **Timing Attack Mitigation**: When an unrecognized email is entered, a dummy BCrypt calculation is performed to maintain constant time response.
- **Generic Error Message**: `Invalid email or password` for all authentication failures (preventing username enumeration).
- **Audit Logging**: Success, failure, lockout, and password change events are saved into immutable `audit_logs`.

### 2.4 Server-Side Medical Privacy Guard
Enforces strict medical privacy at both the HTTP servlet filter layer and the service layer:
- `ADMIN` and `MANAGER` roles are categorically blocked from accessing `/api/clinical/**`, `/api/consultations/**`, and `/api/chat/**`.
- Medical records and online consultation chat rooms are strictly restricted to the patient who booked the appointment and the treating doctor assigned to the session.

### 2.5 HttpOnly, Secure & SameSite=Strict Cookie Session Management
- Next.js Route Handlers (`/api/auth/login`, `/api/auth/register`, `/api/auth/logout`, `/api/auth/me`, `/api/auth/change-password`) intercept JWT tokens and set them inside `HttpOnly`, `Secure`, `SameSite=Strict` cookies (`mc_token`).
- **SameSite=Strict Policy**: `SameSite=Strict` is safely used because the frontend and backend are unified behind Next.js route handlers (`/api/auth/*`), eliminating cross-site request forgery without requiring cross-site cookies.
- Prevents XSS-based token theft in client browser environments.

### 2.6 Real Client IP Extraction & Reverse Proxy Integration
- Next.js Route Handlers extract incoming client IP via `extractClientIp` (from `x-forwarded-for`) and forward it to the backend as `X-Forwarded-For`.
- Spring Boot uses `server.forward-headers-strategy: native` to trust the upstream reverse proxy (Render / Next.js) and populate `request.getRemoteAddr()`.
- Client IP addresses are stored in `audit_logs.ip_address` (truncated to 45 chars for IPv6 safety) and are **never** logged alongside patient names or emails in application logs.

### 2.7 Public Catalog Caching & HTTP Compression
- **Caffeine In-Memory Cache**: Configured with a 120-second TTL for `/api/public/specialisations` and `/api/public/doctors`.
- **Cache Isolation**: Resolved Spring proxy self-invocation bug via dedicated `@Component` `PublicDoctorCatalogCache`.
- **HTTP Cache Headers**: Public endpoints return `Cache-Control: public, max-age=120`. All authenticated, clinical, or PII endpoints return `Cache-Control: no-store, no-cache, must-revalidate, private` and `Pragma: no-cache`.
- **Response Compression**: Gzip compression enabled for all JSON/XML payloads exceeding 1024 bytes.

### 2.8 Database Level Immutability & Concurrency Constraints
- **Audit Log Immutability**: PostgreSQL trigger function `prevent_audit_log_change()` rejects any `UPDATE`, `DELETE`, or `TRUNCATE` operations on `audit_logs`.
- **Schedule Overlap Exclusion**: Exclusion constraints on `sessions` using `btree_gist` and `tsrange(session_date + start_time, session_date + end_time)` reject overlapping active sessions for the same doctor or same room.
- **Pessimistic Row-Level Locking**: `ChannelSessionRepository.findByIdForUpdate` provides `@Lock(LockModeType.PESSIMISTIC_WRITE)` for Member 3 booking serialization (BR-03 max_patients cap).


================================================================================
FILE: docs/audit-log-immutability-verification.md
================================================================================

# Audit Log Immutability Verification Guide

This guide provides test SQL commands for pgAdmin 4 Query Tool or `psql` to verify and capture evidence that the `audit_logs` table cannot be tampered with, updated, deleted, or truncated.

---

## 1. Test Verification SQL Script

Open **pgAdmin 4 Query Tool** or terminal `psql` on the `medichannel` database and execute the following statements:

```sql
-- 1. Inspect existing audit logs
SELECT id, user_id, action, entity_type, ip_address, created_at 
FROM audit_logs 
ORDER BY created_at DESC 
LIMIT 5;

-- 2. Attempt to UPDATE an audit log (Should FAIL)
UPDATE audit_logs 
SET action = 'TAMPERED_RECORD' 
WHERE action = 'LOGIN_SUCCESS';

-- 3. Attempt to DELETE from audit_logs (Should FAIL)
DELETE FROM audit_logs;

-- 4. Attempt to TRUNCATE audit_logs (Should FAIL)
TRUNCATE TABLE audit_logs;
```

---

## 2. Expected Database Output (Evidence for Report Screenshot)

### UPDATE Attempt Output:
```text
ERROR:  audit_logs is immutable
CONTEXT:  PL/pgSQL function prevent_audit_log_change() line 3 at RAISE
```

### DELETE Attempt Output:
```text
ERROR:  audit_logs is immutable
CONTEXT:  PL/pgSQL function prevent_audit_log_change() line 3 at RAISE
```

### TRUNCATE Attempt Output:
```text
ERROR:  audit_logs is immutable
CONTEXT:  PL/pgSQL function prevent_audit_log_change() line 3 at RAISE
```

---

## 3. Explanation of Enforcement Mechanism

- **Trigger Function**: `prevent_audit_log_change()` intercepts any incoming write before rows are modified.
- **Triggers**:
  - `trg_audit_logs_no_update`: Row-level trigger for `UPDATE` or `DELETE`.
  - `trg_audit_logs_no_truncate`: Statement-level trigger for `TRUNCATE`.
- **Privilege Revocation**: `REVOKE UPDATE, DELETE, TRUNCATE ON audit_logs FROM PUBLIC;`


================================================================================
FILE: docs/erd.md
================================================================================

# MediChannel — Entity Relationship Diagram (ERD) & Schema Specifications

This document describes the complete PostgreSQL relational schema (13 tables) conforming strictly to assignment requirements, Sri Lankan medical regulation rules (SLMC), BR-01 to BR-11, and medical privacy boundaries.

---

## 1. Mermaid Entity-Relationship Diagram

```mermaid
erDiagram
    users ||--o| patients : "has profile"
    users ||--o| doctors : "has doctor profile"
    users ||--o{ audit_logs : "triggers"
    users ||--o{ notices : "authors"
    users ||--o{ notifications : "receives"
    specialisations ||--o{ doctors : "categorises"
    rooms ||--o{ sessions : "hosts (physical)"
    doctors ||--o{ sessions : "conducts"
    sessions ||--o{ appointments : "contains"
    patients ||--o{ appointments : "books"
    appointments ||--o| consultations : "proceeds to"
    doctors ||--o{ consultations : "examines"
    consultations ||--o{ chat_messages : "contains"
    users ||--o{ chat_messages : "sends"
    appointments ||--o| feedback : "receives"
    doctors ||--o{ feedback : "evaluated in"
    patients ||--o{ feedback : "submits"

    users {
        UUID id PK
        TEXT email_encrypted
        VARCHAR email_hmac UK "HMAC-SHA256"
        VARCHAR password_hash "BCrypt"
        VARCHAR role "CUSTOMER, DOCTOR, MANAGER, ADMIN"
        TEXT full_name_encrypted "AES-256-GCM"
        BOOLEAN is_active
        BOOLEAN must_change_password
        INTEGER failed_login_attempts "Lockout counter"
        TIMESTAMPTZ locked_until "15-min lockout"
        TIMESTAMPTZ last_login_at
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    patients {
        UUID id PK
        UUID user_id FK, UK
        TEXT nic_encrypted "AES-256-GCM"
        VARCHAR nic_hmac UK "HMAC-SHA256"
        TEXT date_of_birth_encrypted "AES-256-GCM"
        VARCHAR gender "MALE, FEMALE, OTHER"
        TEXT phone_encrypted "AES-256-GCM"
        TEXT address_encrypted "AES-256-GCM"
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    specialisations {
        UUID id PK
        VARCHAR name UK
        TEXT description
        BOOLEAN is_active
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    doctors {
        UUID id PK
        UUID user_id FK, UK
        UUID specialisation_id FK
        VARCHAR slmc_number UK
        TEXT qualifications
        NUMERIC consultation_fee
        TEXT bio
        BOOLEAN is_active
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    rooms {
        UUID id PK
        VARCHAR name UK
        VARCHAR location
        BOOLEAN is_active
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    sessions {
        UUID id PK
        UUID doctor_id FK
        UUID room_id FK "Null if ONLINE"
        DATE session_date
        TIME start_time
        TIME end_time
        VARCHAR session_type "PHYSICAL, ONLINE"
        INTEGER max_patients "1-60"
        INTEGER minutes_per_patient "5-30"
        NUMERIC fee
        INTEGER delay_minutes
        VARCHAR status "SCHEDULED, OPEN, IN_PROGRESS, COMPLETED, CANCELLED"
        INTEGER now_serving
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    appointments {
        UUID id PK
        UUID session_id FK
        UUID patient_id FK
        INTEGER appointment_number "Sequential, unique per session"
        VARCHAR appointment_type "PHYSICAL, ONLINE"
        TEXT reason_encrypted "AES-256-GCM"
        VARCHAR status "BOOKED, ARRIVED, IN_CONSULTATION, COMPLETED, NO_SHOW, CANCELLED"
        VARCHAR payment_status "PENDING, PAID"
        VARCHAR payment_method "CASH, CARD, NULL"
        TIME estimated_time
        VARCHAR booking_reference UK
        TIMESTAMPTZ cancelled_at
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    consultations {
        UUID id PK
        UUID appointment_id FK, UK
        UUID doctor_id FK
        TEXT diagnosis_encrypted "AES-256-GCM"
        TEXT advice_encrypted "AES-256-GCM"
        TEXT prescription_encrypted "AES-256-GCM"
        BOOLEAN is_read_only "True once finished"
        TIMESTAMPTZ started_at
        TIMESTAMPTZ ended_at
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    chat_messages {
        UUID id PK
        UUID consultation_id FK
        UUID sender_user_id FK
        TEXT body_encrypted "AES-256-GCM"
        TIMESTAMPTZ created_at
    }

    notifications {
        UUID id PK
        UUID user_id FK
        VARCHAR notification_type "CALLED, THREE_AWAY, SESSION_DELAYED, SESSION_CANCELLED, CONSULTATION_STARTED"
        VARCHAR title
        TEXT body
        BOOLEAN is_read
        UUID session_id FK
        UUID appointment_id FK
        TIMESTAMPTZ created_at
    }

    feedback {
        UUID id PK
        UUID appointment_id FK, UK
        UUID patient_id FK
        UUID doctor_id FK
        INTEGER rating "1 to 5"
        TEXT comment
        VARCHAR status "PENDING, APPROVED, HIDDEN, DELETED"
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    notices {
        UUID id PK
        VARCHAR title
        TEXT body
        BOOLEAN is_published
        TIMESTAMPTZ published_at
        UUID created_by FK
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    audit_logs {
        UUID id PK
        UUID user_id FK
        VARCHAR action "LOGIN_SUCCESS, LOGIN_FAILURE, ACCOUNT_LOCKED, etc."
        VARCHAR entity_type
        UUID entity_id
        VARCHAR ip_address
        TIMESTAMPTZ created_at
    }
```

---

## 2. Integrity and Business Constraints Summary

| Table | Constraint | Purpose / Rule |
| :--- | :--- | :--- |
| `users` | `uq_users_email_hmac` | Deterministic HMAC-SHA256 uniqueness without decrypting email |
| `users` | `chk_users_role` | Enforces 4 valid roles: `CUSTOMER`, `DOCTOR`, `MANAGER`, `ADMIN` |
| `patients` | `uq_patients_nic_hmac` | Uniqueness of Sri Lankan National Identity Card |
| `sessions` | `chk_sessions_physical_room` | `PHYSICAL` requires a room; `ONLINE` must have null room (BR-01) |
| `sessions` | `chk_sessions_max_patients` | Limit 1 to 60 patients per session |
| `sessions` | `chk_sessions_minutes` | Slot duration 5 to 30 minutes |
| `appointments` | `uq_appointments_number` | Unique slot number per session: no duplicates (BR-03) |
| `appointments` | `uq_appointments_active_patient` | Partial unique index: only 1 active booking per patient per session (BR-04) |
| `audit_logs` | `trg_audit_logs_no_update` | PostgreSQL row-level BEFORE UPDATE/DELETE trigger raising 'audit_logs is immutable' |
| `audit_logs` | `trg_audit_logs_no_truncate` | PostgreSQL statement-level BEFORE TRUNCATE trigger raising 'audit_logs is immutable' |
| `audit_logs` | `REVOKE UPDATE, DELETE, TRUNCATE` | SQL privilege restriction preventing modifications from public/standard roles |

---

## 3. Audit Log Immutability Enforcement (Defense-in-Depth)

The `audit_logs` table represents a non-repudiable record of system events. Immutability is strictly enforced across three architectural layers:

1. **Database Trigger Layer**:
   - `prevent_audit_log_change()` trigger function executed `BEFORE UPDATE OR DELETE ON audit_logs FOR EACH ROW`.
   - Statement-level trigger `BEFORE TRUNCATE ON audit_logs FOR EACH STATEMENT`.
   - Raises PL/pgSQL exception: `'audit_logs is immutable'`.
2. **Database Permissions Layer**:
   - Explicit `REVOKE UPDATE, DELETE, TRUNCATE ON audit_logs FROM PUBLIC;` preventing standard database users from altering the table.
3. **ORM / Application Layer**:
   - Hibernate `@org.hibernate.annotations.Immutable` annotation on the `AuditLog` entity.
   - All `@Column` and `@JoinColumn` attributes mapped with `updatable = false`.
   - `AuditService.record()` is append-only; no modification or deletion methods exist in the service or repository.


================================================================================
FILE: docs/pgadmin-setup-guide.md
================================================================================

# MediChannel — pgAdmin 4 Setup & Database Initialization Guide

This guide walks you through connecting **pgAdmin 4**, creating the `medichannel` database, executing the schema and seed data, and verifying the connection from Spring Boot.

---

## 1. Ensure the PostgreSQL Service Is Running

On Windows, PostgreSQL runs as a background service named `postgresql-x64-18` (or your version number).

### Method A: Via Windows Services GUI (Recommended)
1. Press `Win + R`, type **`services.msc`**, and press **Enter**.
2. Scroll down to find **`postgresql-x64-18 - PostgreSQL Server 18`**.
3. If the Status is not **Running**:
   - Right-click on it and click **Start**.
   - (Optional) Right-click -> **Properties** -> set **Startup type** to **Automatic**.

### Method B: Via Administrator PowerShell / Command Prompt
Open PowerShell as **Administrator** and run:
```powershell
net start postgresql-x64-18
```

---

## 2. Open pgAdmin 4 and Connect to Server

1. Open **pgAdmin 4** from your Start menu (or launch `C:\Program Files\pgAdmin 4\runtime\pgAdmin4.exe`).
2. When pgAdmin 4 opens, you will see the **Object Explorer** on the left panel.
3. Click on **Servers** -> **PostgreSQL 18** (or your server name).
4. Enter the master password you set when you installed PostgreSQL (e.g. your `postgres` password).
5. Check **Save Password** if desired, then click **OK**.

---

## 3. Create the `medichannel` Database

1. In the Object Explorer, expand **PostgreSQL 18**.
2. Right-click on **Databases** -> select **Create** -> **Database...**
3. In the dialog that appears:
   - **Database**: `medichannel`
   - **Owner**: `postgres` (or `medichannel`)
   - **Encoding**: `UTF8`
4. Click **Save**.
5. You should now see `medichannel` listed under **Databases**.

---

## 4. Run `schema.sql` to Create All 13 Tables

1. In Object Explorer, click to select the **`medichannel`** database.
2. In the top navigation bar, click **Tools** -> **Query Tool** (or right-click `medichannel` and choose **Query Tool**).
3. Open the file:
   - Click the **Open File** icon (folder icon on the query editor toolbar).
   - Browse to: `database/schema.sql` (or `backend/src/main/resources/db/schema.sql`).
   - Alternatively, open `database/schema.sql` in VS Code or Notepad, copy all text, and paste it into the pgAdmin 4 Query Editor.
4. Click the **Execute / Run** button (the triangle ▶ icon or press **F5**).
5. The output console at the bottom will display:
   ```
   CREATE EXTENSION
   CREATE TABLE
   ...
   Query returned successfully in ... msec.
   ```

### Created Tables:
Under **`medichannel` -> Schemas -> public -> Tables**, you will see all **13 required tables**:
- `users`
- `patients`
- `specialisations`
- `doctors`
- `rooms`
- `sessions`
- `appointments`
- `consultations`
- `chat_messages`
- `notifications`
- `feedback`
- `notices`
- `audit_logs`

---

## 5. Run `seed-data.sql` to Insert Reference Data

1. In the same Query Tool (or open a new Query Tool on `medichannel`), clear the editor.
2. Open or copy the contents of **`database/seed-data.sql`**:
   - Seeds 15 hospital specialisations (Cardiology, Dermatology, ENT, etc.)
   - Seeds 5 hospital consultation rooms (Room 101, Room 102, etc.)
3. Click **Execute (F5)** ▶.
4. Output will confirm the rows are inserted.

---

## 6. Configure Spring Boot Backend Connection

In `backend/src/main/resources/application.yml` (or via `.env` file):

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/medichannel?sslmode=disable
    username: postgres
    password: YOUR_POSTGRES_PASSWORD_HERE
```

If you set an environment variable or create a `backend/.env` file:
```env
DATABASE_URL=jdbc:postgresql://localhost:5432/medichannel?sslmode=disable
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=YOUR_POSTGRES_PASSWORD_HERE
```

---

## 7. Connecting to Cloud Neon PostgreSQL (For Production / Deployment)

When deploying to Neon (or when testing cloud database):
1. Sign in to your [Neon Console](https://console.neon.tech).
2. Create a project named `medichannel`.
3. Copy your Neon connection string (JDBC format).
4. Set the environment variables:
   ```env
   DATABASE_URL=jdbc:postgresql://<neon-endpoint>.neon.tech/neondb?sslmode=require
   DATABASE_USERNAME=neondb_owner
   DATABASE_PASSWORD=<your-neon-password>
   ```
5. In Neon SQL Editor, paste and run `database/schema.sql` and `database/seed-data.sql`.


================================================================================
FILE: docs/security-evidence-checklist.md
================================================================================

# MediChannel — Security Evidence & Verification Checklist

This document details the exact screenshots, terminal outputs, and automated test reports the **Group Leader (Member 1)** must compile for the final assignment report and viva demonstration.

---

## 1. Criterion C: Cryptographic Implementation (AES-256-GCM + HMAC-SHA256)

- [ ] **Evidence 1.1: Database Ciphertext vs Application Plaintext**
  - **Action**: Run `psql -U postgres -d medichannel -c "SELECT id, email_encrypted, full_name_encrypted, role FROM users LIMIT 3;"`
  - **What to show**: The database stores Base64-encoded binary blobs (`IV || Ciphertext || Tag`) with no readable names or emails.
  - **Counterpart**: Screenshot of `GET /api/auth/me` or `/api/patient/me` showing the decrypted plaintext name and email rendered in JSON.
  - **Key Note**: Highlight that each row has a different random 12-byte IV even if two users had the same name.

- [ ] **Evidence 1.2: HMAC-SHA256 Blind Indexing**
  - **Action**: Run `psql -U postgres -d medichannel -c "SELECT email_hmac FROM users WHERE email_hmac = '...';"`
  - **What to show**: Demonstrates that search queries use deterministic HMAC-SHA256 hashes without ever running `LIKE` queries on plaintext or decrypting whole tables.

- [ ] **Evidence 1.3: Cryptographic Unit Tests Passing**
  - **Action**: Run `mvn test -Dtest=AesGcmAttributeConverterTest,EncryptionServiceTest,HmacSha256HasherTest`
  - **What to show**: All tests green, proving encryption/decryption roundtrips, random IV per call, and HMAC consistency.

---

## 2. Criterion D: Authentication, Rate Limiting & Account Lockout

- [ ] **Evidence 2.1: 5 Consecutive Failed Logins Triggering Lockout**
  - **Action**: Execute 5 failed login requests using `curl` or Postman:
    ```bash
    curl -i -X POST http://localhost:8080/api/auth/login \
      -H "Content-Type: application/json" \
      -d '{"email":"patient1@lankacare.lk","password":"WrongPassword#1"}'
    ```
  - **What to show**: Responses 1 through 5 return `401 Unauthorized` with generic message `Invalid email or password`.
  - **Database Evidence**: Run `SELECT failed_login_attempts, locked_until FROM users WHERE email_hmac = '...';` showing `failed_login_attempts = 5` and `locked_until` set 15 minutes into the future.
  - **6th Attempt Evidence**: Attempting to log in during the 15-minute window still returns `401 Unauthorized` with the generic error, preventing timing-based account enumeration.

- [ ] **Evidence 2.2: Password Change Endpoint Verification**
  - **Action**: Call `POST /api/auth/change-password` with valid bearer token, updating password.
  - **What to show**: Returns `204 No Content`. Database shows `must_change_password = false` and new bcrypt hash.
  - **Audit Evidence**: `SELECT action, entity_type, ip_address FROM audit_logs WHERE action = 'PASSWORD_CHANGED';`

---

## 3. Criterion I: Server-Side Medical Privacy Guard

- [ ] **Evidence 3.1: Manager / Admin Blocked from Clinical Records (403 Forbidden)**
  - **Action**: Execute a request to `/api/clinical/notes` using an ADMIN or MANAGER JWT token:
    ```bash
    curl -i -X GET http://localhost:8080/api/clinical/notes \
      -H "Authorization: Bearer <ADMIN_OR_MANAGER_JWT>"
    ```
  - **What to show**: HTTP response code `403 Forbidden` with JSON body:
    ```json
    {
      "status": 403,
      "error": "Forbidden",
      "message": "Clinical records are restricted to patients and their assigned doctors"
    }
    ```

- [ ] **Evidence 3.2: Patient / Doctor Permitted (200 OK)**
  - **Action**: Repeat request to `/api/clinical/notes` using a CUSTOMER or DOCTOR JWT token.
  - **What to show**: HTTP response code `200 OK` with JSON response.

---

## 4. Criterion J: Audit Log Immutability (Database Triggers)

- [ ] **Evidence 4.1: Database Rejection of Audit Log Tampering**
  - **Action**: In `psql`, attempt an UPDATE and a DELETE on `audit_logs`:
    ```sql
    UPDATE audit_logs SET ip_address = '10.0.0.1' WHERE id = (SELECT id FROM audit_logs LIMIT 1);
    DELETE FROM audit_logs WHERE id = (SELECT id FROM audit_logs LIMIT 1);
    TRUNCATE audit_logs;
    ```
  - **What to show**: PostgreSQL immediately raises an exception:
    `ERROR: audit_logs is immutable`
  - **Significance**: Proves that even a compromised database superuser or SQL injection cannot alter audit trail records.

- [ ] **Evidence 4.2: Real Client IP Forwarding**
  - **Action**: Inspect `SELECT ip_address, action, created_at FROM audit_logs ORDER BY created_at DESC LIMIT 5;`
  - **What to show**: Displays the forwarded client IP (e.g., public or LAN IP) rather than local container loopback `127.0.0.1`.

---

## 5. Criterion G & M: Caching, Compression & Security Headers

- [ ] **Evidence 5.1: Public Catalog In-Memory Caching (Caffeine)**
  - **Action**: Run `mvn test -Dtest=PublicCatalogServiceCacheTest`
  - **What to show**: Unit test proving the database repository is queried exactly once for repeated requests within the 120s TTL window, and re-queried after cache eviction.

- [ ] **Evidence 5.2: HTTP Response Headers (no-store vs public cache)**
  - **Action**: Run `curl -i http://localhost:8080/api/public/specialisations`
    - Look for: `Cache-Control: public, max-age=120`
  - **Action**: Run `curl -i http://localhost:8080/api/auth/me`
    - Look for: `Cache-Control: no-store, no-cache, must-revalidate, private` and `Pragma: no-cache`
  - **Action**: Run `curl -i http://localhost:3000/api/auth/login`
    - Look for: `Set-Cookie: mc_token=...; HttpOnly; Secure; SameSite=Strict; Path=/`

---

## 6. Monorepo Build & Automated Test Summary

- [ ] **Evidence 6.1: Backend Test Suite (37 Passing Tests)**
  - **Action**: Run `mvn clean test` from `backend/` directory.
  - **What to show**: `Tests run: 37, Failures: 0, Errors: 0, Skipped: 0` and `BUILD SUCCESS`.

- [ ] **Evidence 6.2: Frontend Next.js Production Build**
  - **Action**: Run `npm run build` from `frontend/` directory.
  - **What to show**: Successful compilation of static and dynamic server routes with 0 TypeScript/ESLint errors.


================================================================================
FILE: docs/websocket-security-contract.md
================================================================================

# MediChannel — WebSocket Security Contract (Member 4 Integration)

This document specifies the security requirements, protocols, and architectural contract for WebSocket and STOMP messaging in MediChannel, owned by **Member 4 (Real-time Queue & Chat)**.

---

## 1. Connection Endpoint & Handshake

- **Transport**: STOMP 1.2 over SockJS with fallback to native WebSockets.
- **Handshake Endpoint**: `/ws` (allowed in `SecurityConfig` via `.requestMatchers("/ws/**").permitAll()`).
- **Allowed Origins**: Configured dynamically via `${medichannel.cors.allowed-origin}` (default: `http://localhost:3000`).

---

## 2. Authentication Contract

Because WebSocket handshakes initiated by browsers cannot always pass custom HTTP Authorization headers in standard WebSocket APIs, **STOMP frame authentication** is enforced during the `CONNECT` phase:

1. **Client Header**: The client must supply the JWT access token in the STOMP `CONNECT` frame headers:
   ```stomp
   CONNECT
   accept-version:1.2
   heart-beat:10000,10000
   Authorization:Bearer <jwt-access-token>
   passcode:<jwt-access-token>
   ```
2. **ChannelInterceptor Authentication**:
   - Member 4 must register a `ChannelInterceptor` on the `clientInboundChannel` in `WebSocketConfig`.
   - In `preSend(Message<?> message, MessageChannel channel)`:
     ```java
     StompHeaderAccessor accessor = MessageHeaderAccessor.getAccessor(message, StompHeaderAccessor.class);
     if (StompCommand.CONNECT.equals(accessor.getCommand())) {
         String authHeader = accessor.getFirstNativeHeader("Authorization");
         String token = null;
         if (authHeader != null && authHeader.startsWith("Bearer ")) {
             token = authHeader.substring(7);
         } else {
             token = accessor.getPasscode(); // SockJS fallback
         }
         if (token == null || token.isBlank()) {
             throw new AuthenticationCredentialsNotFoundException("Missing JWT authentication token");
         }
         UUID userId = jwtService.extractUserId(token);
         UserAccount user = userAccountRepository.findById(userId)
                 .filter(u -> u.isActive() && !u.isLocked(Instant.now()))
                 .orElseThrow(() -> new BadCredentialsException("Invalid or inactive user"));

         AuthenticatedUser principal = new AuthenticatedUser(user);
         UsernamePasswordAuthenticationToken authentication =
                 new UsernamePasswordAuthenticationToken(principal, null, principal.getAuthorities());
         accessor.setUser(authentication);
     }
     ```

---

## 3. Topic Destination Subscriptions & Permissions

### 3.1 Public / Session Queue Topic
- **Destination**: `/topic/session.{sessionId}.queue`
- **Purpose**: Broadcasts current queue number updates (e.g., `nowServing: 5`).
- **Privacy Restriction (GDPR / Medical Privacy)**:
  - **NEVER** broadcast patient names, NICs, diagnoses, contact numbers, or medical reasons over public topics.
  - The payload must contain solely non-sensitive tracking numbers:
    ```json
    {
      "sessionId": "b9687e1f-13a8-4bb9-bf1b-c74b126d4001",
      "nowServing": 4,
      "totalWaiting": 8,
      "estimatedDelayMinutes": 0,
      "timestamp": "2026-11-16T15:30:00Z"
    }
    ```

### 3.2 Private Consultation Chat
- **Destination**: `/user/queue/chat.{sessionId}` (or `/queue/session.{sessionId}.chat`)
- **Purpose**: Real-time encrypted text consultation between doctor and patient.
- **Subscription Access Control**:
  - In `ChannelInterceptor.preSend`, when `StompCommand.SUBSCRIBE` is received:
    - Member 4 **MUST verify** that the authenticated user (`accessor.getUser()`) is either:
      1. The Doctor assigned to this `sessionId`, OR
      2. The Patient who has an active appointment for this `sessionId`.
    - If any other user (including `ADMIN` or `MANAGER`) attempts to subscribe or send a message, throw an `AccessDeniedException` immediately.
  - Chat messages persisted to database table `chat_messages` must have `body_encrypted` encrypted using the AES-256-GCM converter (`body` JPA field).

---

## 4. Disconnection & Cleanup

- When a client disconnects (`DISCONNECT` frame or TCP close), session tracking records and active subscriptions must be cleaned up gracefully.


================================================================================
FILE: frontend/.dockerignore
================================================================================

node_modules/
.next/
out/
.git
.gitignore
*.log
.env*.local


================================================================================
FILE: frontend/.env.example
================================================================================

API_URL=http://localhost:8080
COOKIE_SECURE=false
NODE_ENV=development


================================================================================
FILE: frontend/Dockerfile
================================================================================

# Dependencies stage
FROM node:22-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci || npm install

# Build stage
FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

RUN npm run build

# Runner stage
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy build artifacts
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]


================================================================================
FILE: frontend/next-env.d.ts
================================================================================

/// <reference types="next" />
/// <reference types="next/image-types/global" />
/// <reference path="./.next/types/routes.d.ts" />

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/api-reference/config/typescript for more information.


================================================================================
FILE: frontend/next.config.ts
================================================================================

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  compress: true,
  poweredByHeader: false
};

export default nextConfig;


================================================================================
FILE: frontend/package.json
================================================================================

{
  "name": "medichannel-web",
  "private": true,
  "version": "0.1.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "^15.1.6",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@types/node": "^22.13.4",
    "@types/react": "^19.0.8",
    "@types/react-dom": "^19.0.3",
    "typescript": "^5.7.3"
  }
}


================================================================================
FILE: frontend/src/app/(public)/change-password/page.tsx
================================================================================

"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

export default function ChangePasswordPage() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess(false);

    const form = new FormData(event.currentTarget);
    const currentPassword = String(form.get("currentPassword") ?? "");
    const newPassword = String(form.get("newPassword") ?? "");
    const confirmPassword = String(form.get("confirmPassword") ?? "");

    if (newPassword !== confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }

    if (newPassword.length < 8) {
      setError("New password must be at least 8 characters long.");
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword })
      });

      setPending(false);

      if (response.status === 204) {
        setSuccess(true);
        (event.target as HTMLFormElement).reset();
        return;
      }

      const body = await response.json().catch(() => ({}));
      setError(body.message ?? "Failed to change password. Please verify current credentials.");
    } catch {
      setPending(false);
      setError("Service temporarily unavailable. Please try again.");
    }
  }

  return (
    <main>
      <section className="card" style={{ maxWidth: 440, margin: "2rem auto" }}>
        <h1>Change Password</h1>
        <p className="muted">
          Required for initial logins and accounts with temporary passwords.
        </p>

        {error && <div className="banner error">{error}</div>}
        {success && (
          <div
            className="banner success"
            style={{
              background: "#e6ffed",
              color: "#1a7f37",
              padding: "0.75rem",
              borderRadius: "6px",
              marginBottom: "1rem"
            }}
          >
            Password updated successfully.
          </div>
        )}

        <form onSubmit={onSubmit}>
          <label>
            Current Password
            <input
              name="currentPassword"
              type="password"
              required
              autoComplete="current-password"
            />
          </label>

          <label>
            New Password
            <input
              name="newPassword"
              type="password"
              required
              minLength={8}
              maxLength={72}
              autoComplete="new-password"
            />
            <small className="muted">At least 8 characters, with letters, numbers, and symbols.</small>
          </label>

          <label>
            Confirm New Password
            <input
              name="confirmPassword"
              type="password"
              required
              minLength={8}
              maxLength={72}
              autoComplete="new-password"
            />
          </label>

          <button type="submit" disabled={pending} style={{ marginTop: "1rem" }}>
            {pending ? "Updating..." : "Update Password"}
          </button>
        </form>

        <p className="muted" style={{ marginTop: "1.5rem" }}>
          Return to <Link href="/login">Login</Link>
        </p>
      </section>
    </main>
  );
}


================================================================================
FILE: frontend/src/app/(public)/doctors/page.tsx
================================================================================


import PublicDoctorSearch from "@/components/PublicDoctorSearch";

export default function DoctorsPage() {
  return <PublicDoctorSearch />;
}


================================================================================
FILE: frontend/src/app/(public)/login/page.tsx
================================================================================

"use client";

import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const ROLE_HOME: Record<string, string> = {
  CUSTOMER: "/patient",
  DOCTOR: "/doctor",
  MANAGER: "/manager",
  ADMIN: "/admin"
};

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  // Validate next redirect to prevent open redirect attacks
  const rawNext = searchParams.get("next");
  const validNext = rawNext && rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : null;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password")
        })
      });
      const body = await response.json().catch(() => ({}));
      setPending(false);
      if (!response.ok) {
        setError(body.message ?? "Invalid email or password");
        return;
      }
      const destination = validNext ?? ROLE_HOME[body.role] ?? "/";
      router.push(destination);
      router.refresh();
    } catch {
      setPending(false);
      setError("Service temporarily unavailable");
    }
  }

  return (
    <main>
      <section className="card">
        <h1>Log in</h1>
        <p className="muted">One generic error is returned for a wrong password or a locked account.</p>
        <form onSubmit={onSubmit}>
          <label>
            Email
            <input name="email" type="email" required autoComplete="username" />
          </label>
          <label>
            Password
            <input name="password" type="password" required autoComplete="current-password" />
          </label>
          {error && <p className="error">{error}</p>}
          <button type="submit" disabled={pending}>
            {pending ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<main><div className="card">Loading…</div></main>}>
      <LoginForm />
    </Suspense>
  );
}


================================================================================
FILE: frontend/src/app/(public)/page.tsx
================================================================================


import NoticeBanner from "@/components/NoticeBanner";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "30px 20px",
        backgroundColor: "#f8fafc",
      }}
    >
      <div
        style={{
          textAlign: "center",
          padding: "40px 20px",
        }}
      >
        <h1 style={{ fontSize: "36px", color: "#075985" }}>
          Welcome to MediChannel
        </h1>

        <p style={{ fontSize: "18px", color: "#475569" }}>
          Your trusted hospital channeling and appointment system.
        </p>
      </div>

      <NoticeBanner />
    </main>
  );
}


================================================================================
FILE: frontend/src/app/(public)/register/page.tsx
================================================================================


"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

interface FieldErrors {
  [key: string]: string;
}

export default function RegisterPage() {
  const router = useRouter();

  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setFieldErrors({});
    setLoading(true);

    const form = new FormData(event.currentTarget);

    const payload = {
      fullName: String(form.get("fullName") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      nic: String(form.get("nic") ?? "").trim(),
      dateOfBirth: String(form.get("dateOfBirth") ?? ""),
      gender: String(form.get("gender") ?? ""),
      phone: String(form.get("phone") ?? "").trim(),
      address: String(form.get("address") ?? "").trim(),
      password: String(form.get("password") ?? ""),
    };

    // Frontend validation
    const errors: FieldErrors = {};

    if (payload.fullName.length < 2) {
      errors.fullName = "Please enter your full name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      errors.email = "Enter a valid email address.";
    }

    if (!/^(\d{9}[VXvx]|\d{12})$/.test(payload.nic)) {
      errors.nic = "Enter a valid NIC (901234567V or 199012345678).";
    }

    if (!payload.dateOfBirth) {
      errors.dateOfBirth = "Date of birth is required.";
    } else if (new Date(payload.dateOfBirth) >= new Date()) {
      errors.dateOfBirth = "Date of birth must be in the past.";
    }

    if (!/^(07\d{8})$/.test(payload.phone)) {
      errors.phone = "Phone must be in 07XXXXXXXX format.";
    }

    if (payload.address.length < 3) {
      errors.address = "Please enter your address.";
    }

    if (
      payload.password.length < 8 ||
      !/[A-Za-z]/.test(payload.password) ||
      !/\d/.test(payload.password) ||
      !/[^A-Za-z0-9]/.test(payload.password)
    ) {
      errors.password =
        "Password needs 8+ characters, a letter, a number and a special character.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const body = await response.json().catch(() => ({}));

      if (!response.ok) {
        const mapped: FieldErrors = {};

        for (const item of body.fieldErrors ?? []) {
          mapped[item.field] = item.message;
        }

        setFieldErrors(mapped);
        setError(body.message ?? "Unable to create your account.");
        return;
      }

      // Registration automatically creates a login session
      router.push("/patient");
      router.refresh();
    } catch (err) {
      console.error("Registration error:", err);
      setError("Server unavailable. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={styles.page}>
      <section style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.heading}>Create Patient Account</h1>
          <p style={styles.subtitle}>
            Register with MediChannel to manage your hospital appointments.
          </p>
        </div>

        <form onSubmit={onSubmit} style={styles.form}>
          <label style={styles.label}>
            Full Name
            <input
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              required
              maxLength={120}
              style={styles.input}
            />
            {fieldErrors.fullName && (
              <span style={styles.error}>{fieldErrors.fullName}</span>
            )}
          </label>

          <label style={styles.label}>
            Email Address
            <input
              name="email"
              type="email"
              placeholder="example@gmail.com"
              autoComplete="email"
              required
              style={styles.input}
            />
            {fieldErrors.email && (
              <span style={styles.error}>{fieldErrors.email}</span>
            )}
          </label>

          <label style={styles.label}>
            Sri Lankan NIC
            <input
              name="nic"
              type="text"
              placeholder="199012345678 or 901234567V"
              required
              maxLength={12}
              style={styles.input}
            />
            {fieldErrors.nic && (
              <span style={styles.error}>{fieldErrors.nic}</span>
            )}
          </label>

          <label style={styles.label}>
            Date of Birth
            <input
              name="dateOfBirth"
              type="date"
              max={new Date().toLocaleDateString("en-CA", {
                timeZone: "Asia/Colombo",
              })}
              required
              style={styles.input}
            />
            {fieldErrors.dateOfBirth && (
              <span style={styles.error}>
                {fieldErrors.dateOfBirth}
              </span>
            )}
          </label>

          <label style={styles.label}>
            Gender
            <select
              name="gender"
              required
              defaultValue=""
              style={styles.input}
            >
              <option value="" disabled>
                Select gender
              </option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
          </label>

          <label style={styles.label}>
            Phone Number
            <input
              name="phone"
              type="tel"
              placeholder="07XXXXXXXX"
              maxLength={10}
              autoComplete="tel"
              required
              style={styles.input}
            />
            {fieldErrors.phone && (
              <span style={styles.error}>{fieldErrors.phone}</span>
            )}
          </label>

          <label style={styles.label}>
            Home Address
            <textarea
              name="address"
              placeholder="Enter your residential address"
              required
              maxLength={250}
              rows={3}
              style={{ ...styles.input, resize: "vertical" }}
            />
            {fieldErrors.address && (
              <span style={styles.error}>{fieldErrors.address}</span>
            )}
          </label>

          <label style={styles.label}>
            Password
            <div style={styles.passwordWrapper}>
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                autoComplete="new-password"
                required
                maxLength={72}
                style={{ ...styles.input, flex: 1 }}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.showButton}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <small style={styles.hint}>
              Minimum 8 characters, including a letter, number and special
              character.
            </small>

            {fieldErrors.password && (
              <span style={styles.error}>{fieldErrors.password}</span>
            )}
          </label>

          {error && (
            <div role="alert" style={styles.errorBox}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.submitButton,
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <p style={styles.footer}>
            Already have an account?{" "}
            <a href="/login" style={styles.link}>
              Sign in
            </a>
          </p>
        </form>
      </section>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "#f1f5f9",
    padding: "40px 16px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
  },
  card: {
    width: "100%",
    maxWidth: "550px",
    background: "#ffffff",
    padding: "32px",
    borderRadius: "14px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.07)",
  },
  header: {
    textAlign: "center",
    marginBottom: "28px",
  },
  heading: {
    color: "#075985",
    fontSize: "28px",
    fontWeight: 700,
    marginBottom: "10px",
  },
  subtitle: {
    color: "#64748b",
    lineHeight: 1.6,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  label: {
    display: "flex",
    flexDirection: "column",
    gap: "7px",
    color: "#334155",
    fontWeight: 600,
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "7px",
    fontSize: "15px",
    background: "#ffffff",
    color: "#0f172a",
  },
  passwordWrapper: {
    display: "flex",
    gap: "8px",
  },
  showButton: {
    border: "1px solid #cbd5e1",
    background: "#f1f5f9",
    borderRadius: "7px",
    padding: "0 14px",
    cursor: "pointer",
  },
  hint: {
    color: "#64748b",
    fontWeight: 400,
    lineHeight: 1.5,
  },
  error: {
    color: "#dc2626",
    fontSize: "13px",
    fontWeight: 400,
  },
  errorBox: {
    background: "#fee2e2",
    color: "#b91c1c",
    padding: "12px",
    borderRadius: "7px",
    fontSize: "14px",
  },
  submitButton: {
    width: "100%",
    padding: "14px",
    background: "#0284c7",
    color: "#ffffff",
    border: "none",
    borderRadius: "7px",
    fontSize: "16px",
    fontWeight: 700,
    cursor: "pointer",
  },
  footer: {
    textAlign: "center",
    color: "#64748b",
    fontSize: "14px",
  },
  link: {
    color: "#0284c7",
    fontWeight: 700,
    textDecoration: "none",
  },
};


================================================================================
FILE: frontend/src/app/admin/page.tsx
================================================================================

import { ManagerPortal } from "@/components/manager/ManagerPortal";

export default function ManagerHomePage() {
  return <ManagerPortal />;
}


================================================================================
FILE: frontend/src/app/api/auth/change-password/route.ts
================================================================================

import { NextRequest, NextResponse } from "next/server";
import { backendFetch, extractClientIp } from "@/lib/api";
import { getAccessToken } from "@/lib/cookies";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const token = await getAccessToken();
  if (!token) {
    return NextResponse.json({ message: "Authentication required" }, { status: 401 });
  }

  try {
    const payload = await request.json();
    const clientIp = extractClientIp(request);
    const extraHeaders: Record<string, string> = {};
    if (clientIp) {
      extraHeaders["X-Forwarded-For"] = clientIp;
    }

    const upstream = await backendFetch(
      "/api/auth/change-password",
      {
        method: "POST",
        body: JSON.stringify(payload)
      },
      token,
      extraHeaders
    );

    if (upstream.status === 204) {
      const response = new NextResponse(null, { status: 204 });
      response.headers.set("Cache-Control", "no-store");
      return response;
    }

    const body = await upstream.json().catch(() => ({}));
    const response = NextResponse.json(body, { status: upstream.status });
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch {
    return NextResponse.json(
      { message: "Service temporarily unavailable" },
      { status: 502 }
    );
  }
}


================================================================================
FILE: frontend/src/app/api/auth/login/route.ts
================================================================================

import { NextRequest, NextResponse } from "next/server";
import { backendFetch, extractClientIp } from "@/lib/api";
import { cookieOptions, ACCESS_COOKIE } from "@/lib/cookies";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const clientIp = extractClientIp(request);
    const extraHeaders: Record<string, string> = {};
    if (clientIp) {
      extraHeaders["X-Forwarded-For"] = clientIp;
    }

    const upstream = await backendFetch(
      "/api/auth/login",
      {
        method: "POST",
        body: JSON.stringify(payload)
      },
      null,
      extraHeaders
    );

    const body = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      return NextResponse.json(body, { status: upstream.status });
    }

    const response = NextResponse.json(
      {
        userId: body.userId,
        role: body.role,
        fullName: body.fullName,
        mustChangePassword: body.mustChangePassword
      },
      { status: 200 }
    );
    response.cookies.set(ACCESS_COOKIE, body.accessToken, await cookieOptions());
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch {
    return NextResponse.json(
      { message: "Service temporarily unavailable" },
      { status: 502 }
    );
  }
}


================================================================================
FILE: frontend/src/app/api/auth/logout/route.ts
================================================================================

import { NextResponse } from "next/server";
import { ACCESS_COOKIE, cookieOptions } from "@/lib/cookies";

export const runtime = "nodejs";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ACCESS_COOKIE, "", { ...(await cookieOptions()), maxAge: 0 });
  response.headers.set("Cache-Control", "no-store");
  return response;
}


================================================================================
FILE: frontend/src/app/api/auth/me/route.ts
================================================================================

import { NextRequest, NextResponse } from "next/server";
import { backendFetch, extractClientIp } from "@/lib/api";
import { getAccessToken } from "@/lib/cookies";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const token = await getAccessToken();
  if (!token) {
    return NextResponse.json({ message: "Authentication required" }, { status: 401 });
  }

  const clientIp = extractClientIp(request);
  const extraHeaders: Record<string, string> = {};
  if (clientIp) {
    extraHeaders["X-Forwarded-For"] = clientIp;
  }

  try {
    const upstream = await backendFetch("/api/auth/me", { method: "GET" }, token, extraHeaders);
    const body = await upstream.json().catch(() => ({}));
    const response = NextResponse.json(body, { status: upstream.status });
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch {
    return NextResponse.json(
      { message: "Service temporarily unavailable" },
      { status: 502 }
    );
  }
}


================================================================================
FILE: frontend/src/app/api/auth/register/route.ts
================================================================================

import { NextRequest, NextResponse } from "next/server";
import { backendFetch, extractClientIp } from "@/lib/api";
import { cookieOptions, ACCESS_COOKIE } from "@/lib/cookies";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const clientIp = extractClientIp(request);
    const extraHeaders: Record<string, string> = {};
    if (clientIp) {
      extraHeaders["X-Forwarded-For"] = clientIp;
    }

    const upstream = await backendFetch(
      "/api/auth/register",
      {
        method: "POST",
        body: JSON.stringify(payload)
      },
      null,
      extraHeaders
    );

    const body = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      return NextResponse.json(body, { status: upstream.status });
    }

    const response = NextResponse.json(
      {
        userId: body.userId,
        role: body.role,
        fullName: body.fullName,
        mustChangePassword: body.mustChangePassword
      },
      { status: 201 }
    );
    response.cookies.set(ACCESS_COOKIE, body.accessToken, await cookieOptions());
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch {
    return NextResponse.json(
      { message: "Service temporarily unavailable" },
      { status: 502 }
    );
  }
}


================================================================================
FILE: frontend/src/app/api/proxy/[...path]/route.ts
================================================================================

import { NextRequest, NextResponse } from "next/server";
import { backendFetch, extractClientIp } from "@/lib/api";
import { getAccessToken } from "@/lib/cookies";

export const runtime = "nodejs";

async function forward(request: NextRequest, path: string[]) {
  const token = await getAccessToken();
  const search = request.nextUrl.search;
  const target = `/api/${path.join("/")}${search}`;
  const init: RequestInit = { method: request.method };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = await request.text();
  }
  const clientIp = extractClientIp(request);
  const extraHeaders: Record<string, string> = {};
  if (clientIp) {
    extraHeaders["X-Forwarded-For"] = clientIp;
  }

  try {
    const upstream = await backendFetch(target, init, token, extraHeaders);
    const payload = await upstream.text();
    const response = new NextResponse(payload, { status: upstream.status });
    response.headers.set("Content-Type", upstream.headers.get("Content-Type") ?? "application/json");
    const cacheControl = path[0] === "public" ? "public, max-age=120" : "no-store";
    response.headers.set("Cache-Control", cacheControl);
    return response;
  } catch {
    return NextResponse.json(
      { message: "Service temporarily unavailable" },
      { status: 502 }
    );
  }
}

export async function GET(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  return forward(request, path);
}

export async function POST(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  return forward(request, path);
}

export async function PUT(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  return forward(request, path);
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  return forward(request, path);
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  return forward(request, path);
}


================================================================================
FILE: frontend/src/app/doctor/page.tsx
================================================================================

import { DoctorCockpit } from "@/components/doctor/DoctorCockpit";

export default function DoctorHomePage() {
  return <DoctorCockpit />;
}


================================================================================
FILE: frontend/src/app/globals.css
================================================================================

:root {
  --bg: #f4f7fb;
  --card: #ffffff;
  --ink: #12324a;
  --muted: #5b7183;
  --line: #d7e2ec;
  --brand: #0f6a73;
  --brand-dark: #0b4f56;
  --accent: #c9a227;
  --danger: #b42318;
}

* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body {
  font-family: Georgia, "Times New Roman", serif;
  background: radial-gradient(circle at top right, #e8f3f4, var(--bg) 40%);
  color: var(--ink);
  min-height: 100vh;
}

a { color: var(--brand-dark); text-decoration: none; }
main { max-width: 1100px; margin: 0 auto; padding: 24px 20px 64px; }

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid var(--line);
  background: rgba(255,255,255,0.9);
}
.brand { font-weight: 700; letter-spacing: 0.04em; color: var(--brand-dark); }
.nav { display: flex; gap: 16px; font-size: 0.95rem; }

.hero, .card {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 8px 30px rgba(18, 50, 74, 0.06);
}
.hero h1 { margin: 0 0 8px; font-size: 2.1rem; }
.hero p, .muted { color: var(--muted); }

.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 14px; margin-top: 20px; }
.tile { border: 1px solid var(--line); border-radius: 12px; padding: 16px; background: #fbfdfd; }
.tile h3 { margin: 0 0 6px; font-size: 1rem; }

form { display: grid; gap: 12px; max-width: 460px; }
label { display: grid; gap: 6px; font-size: 0.92rem; }
input, select, textarea, button {
  font: inherit;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--line);
}
button {
  background: var(--brand);
  color: white;
  border: 0;
  cursor: pointer;
}
button:hover { background: var(--brand-dark); }
.error { color: var(--danger); font-size: 0.9rem; }
.notice { border-left: 4px solid var(--accent); padding-left: 12px; }


================================================================================
FILE: frontend/src/app/layout.tsx
================================================================================

import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "MediChannel | Lanka Care Hospital",
  description: "Hospital channelling and appointment system"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}


================================================================================
FILE: frontend/src/app/manager/page.tsx
================================================================================

export default function ManagerHome() {
  return (
    <main>
      <section className="card">
        <h1>Manager desk</h1>
        <p className="muted">Member 5 will add reception, notices and reports. Clinical notes stay blocked.</p>
      </section>
    </main>
  );
}


================================================================================
FILE: frontend/src/app/patient/appointments/page.tsx
================================================================================


"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { portalRequest } from "@/lib/portalClient";
import type { PatientAppointment } from "@/types/portal";

export default function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState<PatientAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadAppointments() {
    try {
      setLoading(true);
      setError("");

      const data = await portalRequest<PatientAppointment[]>(
        "/patient/appointments"
      );
      console.log("APPOINTMENTS RESPONSE:", data);
      setAppointments(data);
      
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load appointments"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAppointments();
  }, []);

  async function handleCancel(appointmentId: string) {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmed) return;

    try {
      setCancellingId(appointmentId);
      setError("");
      setSuccess("");

      await portalRequest<string>(
        `/patient/appointments/${appointmentId}/cancel`,
        {
          method: "PATCH",
        }
      );

      setSuccess("Appointment cancelled successfully.");

      await loadAppointments();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to cancel appointment"
      );
    } finally {
      setCancellingId(null);
    }
  }

  function formatDate(value: string) {
    return new Date(value + "T00:00:00").toLocaleDateString(
      "en-LK",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  }

  function formatTime(value: string) {
    const [hours, minutes] = value.split(":");
    const date = new Date();
    date.setHours(Number(hours), Number(minutes));

    return date.toLocaleTimeString("en-LK", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  }

  function formatMoney(value: number) {
    return `LKR ${Number(value).toLocaleString("en-LK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  return (
    <main>
      <section className="hero">
        <h1>My Appointments</h1>

        <p className="muted">
          View and manage your bookings.
        </p>

        <Link href="/patient">
          <button type="button">Back to Dashboard</button>
        </Link>
      </section>

      <section style={{ marginTop: 24 }}>
        {success && (
          <article className="tile">
            <p style={{ color: "green" }}>{success}</p>
          </article>
        )}

        {error && (
          <article className="tile">
            <p style={{ color: "red" }}>{error}</p>
          </article>
        )}

        {loading && (
          <article className="tile">
            <p>Loading your appointments...</p>
          </article>
        )}

        {!loading && appointments.length === 0 && !error && (
          <article className="tile">
            <h2>No Appointments Yet</h2>

            <p className="muted">
              You haven't booked any appointments yet.
            </p>

            <Link href="/doctors">
              <button type="button">Find a Doctor</button>
            </Link>
          </article>
        )}

        {!loading && appointments.length > 0 && (
          <div className="grid">
            {appointments.map((appointment) => (
              <article className="tile" key={appointment.appointmentId}>
                <h2>{appointment.doctorName}</h2>

                <p className="muted">
                  {appointment.specialisationName}
                </p>

                <hr />

                <p>
                  <strong>Booking Reference:</strong>{" "}
                  {appointment.bookingReference}
                </p>

                <p>
                  <strong>Appointment Number:</strong>{" "}
                  {appointment.appointmentNumber}
                </p>

                <p>
                  <strong>Date:</strong>{" "}
                  {formatDate(appointment.sessionDate)}
                </p>

                <p>
                  <strong>Start Time:</strong>{" "}
                  {formatTime(appointment.startTime)}
                </p>

                <p>
                  <strong>Estimated Time:</strong>{" "}
                  {formatTime(appointment.estimatedTime)}
                </p>

                <p>
                  <strong>Session Type:</strong>{" "}
                  {appointment.sessionType}
                </p>

                <p>
                  <strong>Room:</strong>{" "}
                  {appointment.roomName}
                </p>

                <p>
                  <strong>Fee:</strong>{" "}
                  {formatMoney(appointment.fee)}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  {appointment.status.replaceAll("_", " ")}
                </p>

                <p>
                  <strong>Payment:</strong>{" "}
                  {appointment.paymentStatus}
                </p>

                <p>
                  <strong>Now Serving:</strong>{" "}
                  {appointment.nowServing ?? "Not started"}
                </p>

                {appointment.status === "BOOKED" && (
                  <button
                    type="button"
                    onClick={() => handleCancel(appointment.appointmentId)}
                    disabled={cancellingId !== null}
                    style={{ background: "#dc2626", marginTop: 12 }}
                  >
                    {cancellingId === appointment.appointmentId
                      ? "Cancelling..."
                      : "Cancel Appointment"}
                  </button>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}


================================================================================
FILE: frontend/src/app/patient/page.tsx
================================================================================


"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { portalRequest } from "@/lib/portalClient";

interface PatientAppointment {
  id: string;
  bookingReference: string;
  appointmentNumber: number;
  doctorName: string;
  specialisationName: string;
  sessionDate: string;
  startTime: string;
  estimatedTime: string;
  appointmentType: "PHYSICAL" | "ONLINE";
  fee: number;
  roomName: string;
  nowServing: number | null;
  status: string;
  paymentStatus: string;
}

export default function PatientHome() {
  const [appointments, setAppointments] = useState<
    PatientAppointment[]
  >([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load logged-in patient's appointments.
  useEffect(() => {
    let active = true;

    async function loadAppointments() {
      setLoading(true);
      setError("");

      try {
        const data = await portalRequest<PatientAppointment[]>(
          "/patient/appointments"
        );

        if (active) {
          setAppointments(data);
        }
      } catch (err) {
        console.error("Appointment loading error:", err);

        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load appointments."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadAppointments();

    return () => {
      active = false;
    };
  }, []);

  // Calculate appointment statistics.

  const totalCount = appointments.length;
  const completedCount = appointments.filter(
    (appointment) =>
      appointment.status?.toUpperCase() === "COMPLETED"
  ).length;

  const cancelledCount = appointments.filter((appointment) =>
    ["CANCELLED", "CANCELED"].includes(
      appointment.status?.toUpperCase()
    )
  ).length;

const activeCount = appointments.filter(
  (appointment) =>
    ["BOOKED", "ARRIVED", "IN_CONSULTATION"].includes(
      appointment.status?.toUpperCase()
    )
).length;

  return (
    <main>
      <section className="hero">
        <h1>Welcome to MediChannel</h1>

        <p className="muted">
          Manage your appointments and healthcare records
          from one place.
        </p>
      </section>

      {/* Dashboard statistics */}

      <section className="grid" style={{ marginTop: 24 }}>

        <article className="tile">
  <h3>Total Appointments</h3>

  <h1>{loading ? "..." : totalCount}</h1>

  <p className="muted">
    All your appointments
  </p>
</article>
        <article className="tile">
          <h3>My Appointments</h3>

          <h1>{loading ? "..." : activeCount}</h1>

          <p className="muted">
            Your active appointments
          </p>
        </article>

        <article className="tile">
          <h3>Completed Visits</h3>

          <h1>{loading ? "..." : completedCount}</h1>

          <p className="muted">
            Your completed consultations
          </p>
        </article>

        <article className="tile">
          <h3>Cancelled Appointments</h3>

          <h1>{loading ? "..." : cancelledCount}</h1>

          <p className="muted">
            Your cancelled appointments
          </p>
        </article>
      </section>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {/* Quick actions */}
      <section style={{ marginTop: 32 }}>
        <h2>Quick Actions</h2>

        <div className="grid">
          <article className="tile">
            <h3>Find a Doctor</h3>

            <p className="muted">
              Search doctors and view available sessions.
            </p>

            <Link href="/doctors">
              <button type="button">
                Find Doctors
              </button>
            </Link>
          </article>

          <article className="tile">
            <h3>My Appointments</h3>

            <p className="muted">
              View your appointments and booking details.
            </p>

            <Link href="/patient/appointments">
              <button type="button">
                View Appointments
              </button>
            </Link>
          </article>

          <article className="tile">
            <h3>Post-Visit Records</h3>

            <p className="muted">
              View consultation summaries and prescriptions.
            </p>

            <button type="button" disabled>
              Coming Soon
            </button>
          </article>
        </div>
      </section>

      {/* Information */}
      <section style={{ marginTop: 32 }}>
        <article className="tile">
          <h2>Patient Portal</h2>

          <p className="muted">
            Welcome to your personal healthcare portal.
            You can search doctors, book appointments,
            and manage your healthcare appointments
            from one place.
          </p>
        </article>
      </section>
    </main>
  );
}


================================================================================
FILE: frontend/src/components/doctor/ConsultationPad.tsx
================================================================================

"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  AlertBanner,
  EmptyState,
  TableSkeleton
} from "@/components/portal/FeedbackStates";
import { Modal } from "@/components/portal/Modal";
import { StatusBadge } from "@/components/portal/StatusBadge";
import {
  formatTime12h,
  PortalApiError,
  portalRequest
} from "@/lib/portalClient";
import type { ConsultationRecord, QueueAppointment } from "@/types/portal";

interface ConsultationPadProps {
  appointment: QueueAppointment | null;
  onConsultationEnded: () => Promise<void>;
}

export function ConsultationPad({
  appointment,
  onConsultationEnded
}: ConsultationPadProps) {
  const [record, setRecord] = useState<ConsultationRecord | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [diagnosis, setDiagnosis] = useState("");
  const [advice, setAdvice] = useState("");
  const [prescription, setPrescription] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const [lockModalOpen, setLockModalOpen] = useState(false);
  const [ending, setEnding] = useState(false);

  const appointmentId = appointment?.appointmentId ?? null;
  const canLoadConsultation = Boolean(
    appointment &&
      (appointment.status === "IN_CONSULTATION" ||
        appointment.status === "COMPLETED" ||
        appointment.hasConsultation)
  );

  const loadConsultation = useCallback(async () => {
    if (!appointmentId || !canLoadConsultation) {
      setRecord(null);
      setError(null);
      setFeedback(null);
      return;
    }

    setLoading(true);
    setError(null);
    setFeedback(null);
    setFieldErrors({});
    try {
      const res = await portalRequest<ConsultationRecord>(
        `/consultations/appointments/${appointmentId}`
      );
      setRecord(res);
      setDiagnosis(res.diagnosis ?? "");
      setAdvice(res.advice ?? "");
      setPrescription(res.prescription ?? "");
    } catch (err) {
      setRecord(null);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to open clinical consultation record"
      );
    } finally {
      setLoading(false);
    }
  }, [appointmentId, canLoadConsultation]);

  useEffect(() => {
    void loadConsultation();
  }, [loadConsultation]);

  async function handleSaveDraft(e: FormEvent) {
    e.preventDefault();
    if (!appointmentId || !record || record.readOnly) {
      return;
    }

    setSaving(true);
    setError(null);
    setFeedback(null);
    setFieldErrors({});
    try {
      const updated = await portalRequest<ConsultationRecord>(
        `/consultations/appointments/${appointmentId}`,
        {
          method: "PUT",
          body: JSON.stringify({
            diagnosis: diagnosis.trim() || null,
            advice: advice.trim() || null,
            prescription: prescription.trim() || null
          })
        }
      );
      setRecord(updated);
      setDiagnosis(updated.diagnosis ?? "");
      setAdvice(updated.advice ?? "");
      setPrescription(updated.prescription ?? "");
      setFeedback("Clinical notes saved and encrypted (AES-256-GCM).");
    } catch (err) {
      if (err instanceof PortalApiError) {
        setFieldErrors(err.fields);
        setError(err.message);
      } else {
        setError("Failed to save clinical notes");
      }
    } finally {
      setSaving(false);
    }
  }

  function requestEndAndLock() {
    setFieldErrors({});
    setError(null);
    if (!diagnosis.trim()) {
      setFieldErrors({
        diagnosis: "Diagnosis summary is required before ending the consultation"
      });
      return;
    }
    setLockModalOpen(true);
  }

  async function handleConfirmEnd() {
    if (!appointmentId) {
      return;
    }

    setEnding(true);
    setError(null);
    try {
      const ended = await portalRequest<ConsultationRecord>(
        `/consultations/appointments/${appointmentId}/end`,
        {
          method: "POST",
          body: JSON.stringify({
            diagnosis: diagnosis.trim(),
            advice: advice.trim() || null,
            prescription: prescription.trim() || null
          })
        }
      );
      setRecord(ended);
      setDiagnosis(ended.diagnosis ?? "");
      setAdvice(ended.advice ?? "");
      setPrescription(ended.prescription ?? "");
      setLockModalOpen(false);
      setFeedback(
        "Consultation ended, locked read-only (BR-09), and appointment marked COMPLETED."
      );
      await onConsultationEnded();
    } catch (err) {
      setLockModalOpen(false);
      if (err instanceof PortalApiError) {
        setFieldErrors(err.fields);
        setError(err.message);
      } else {
        setError("Unable to end consultation");
      }
    } finally {
      setEnding(false);
    }
  }

  if (!appointment) {
    return (
      <section className="mc-panel">
        <div className="mc-panel-header">
          <div>
            <h2 className="mc-panel-title">Clinical Consultation Pad</h2>
            <p className="mc-panel-subtitle">
              Encrypted diagnosis, medical advice, and prescription authoring.
            </p>
          </div>
          <span className="mc-security-pill">AES-256-GCM Encrypted</span>
        </div>
        <EmptyState
          title="No patient selected"
          description="Call the next patient from the queue or click 'Open Notes' on an active/completed appointment to author or print clinical records."
        />
      </section>
    );
  }

  if (!canLoadConsultation) {
    return (
      <section className="mc-panel">
        <div className="mc-panel-header">
          <div>
            <h2 className="mc-panel-title">
              Appointment #{appointment.appointmentNumber} ·{" "}
              {appointment.patientName}
            </h2>
            <p className="mc-panel-subtitle">
              Ref {appointment.bookingReference} ·{" "}
              {formatTime12h(appointment.estimatedTime)}
            </p>
          </div>
          <StatusBadge value={appointment.status} />
        </div>
        <AlertBanner
          tone="info"
          message="BR-09: The clinical consultation pad opens only after you call and start this patient's appointment."
        />
        <div className="mc-field" style={{ marginTop: 12 }}>
          <span className="mc-label">Reason for Visit (Patient Submitted)</span>
          <div
            style={{
              background: "#f8fbff",
              border: "1px solid #dbeafe",
              borderRadius: 12,
              padding: "12px 14px",
              fontSize: "0.92rem"
            }}
          >
            {appointment.reasonForVisit || "Not specified"}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mc-panel">
      <div className="mc-panel-header">
        <div>
          <h2 className="mc-panel-title">
            Clinical Consultation · #{appointment.appointmentNumber}
          </h2>
          <p className="mc-panel-subtitle">
            {appointment.patientName} · Ref {appointment.bookingReference}
          </p>
        </div>
        <div className="mc-actions">
          <span className="mc-security-pill">
            AES-256 Encrypted · Doctor &amp; Patient Only
          </span>
          {record?.readOnly && (
            <StatusBadge value="COMPLETED" label="Locked Read-Only (BR-09)" />
          )}
        </div>
      </div>

      {feedback && (
        <AlertBanner
          tone="success"
          message={feedback}
          onDismiss={() => setFeedback(null)}
        />
      )}
      {error && (
        <AlertBanner
          tone="error"
          message={error}
          onDismiss={() => setError(null)}
        />
      )}

      {loading ? (
        <TableSkeleton rows={4} />
      ) : !record ? (
        <EmptyState
          title="Consultation unavailable"
          description="Try reloading once the appointment has been started."
          action={
            <button
              type="button"
              className="mc-btn mc-btn-secondary"
              onClick={() => void loadConsultation()}
            >
              Retry
            </button>
          }
        />
      ) : (
        <>
          {/* Clinical Header Summary */}
          <div
            style={{
              background: "linear-gradient(135deg, #f0f9ff 0%, #ffffff 100%)",
              border: "1px solid #bae6fd",
              borderRadius: 14,
              padding: "14px 16px",
              marginBottom: 16
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                gap: 8,
                marginBottom: 8
              }}
            >
              <div>
                <div className="mc-cell-main">
                  {record.doctorName} ({record.doctorSlmcNumber})
                </div>
                <div className="mc-cell-sub">
                  {record.specialisationName} · {record.doctorQualifications}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="mc-cell-main">
                  {record.sessionDate} · {formatTime12h(record.sessionStartTime)}
                </div>
                <div className="mc-cell-sub">
                  {record.sessionType === "PHYSICAL"
                    ? record.roomName ?? "Hospital Room"
                    : "Online Consultation"}
                </div>
              </div>
            </div>
            <div
              style={{
                borderTop: "1px solid #dbeafe",
                paddingTop: 8,
                fontSize: "0.88rem"
              }}
            >
              <strong>Patient Reason for Visit:</strong>{" "}
              {record.reasonForVisit || "Not specified"}
            </div>
          </div>

          {record.readOnly ? (
            <div className="mc-form">
              <div className="mc-field">
                <span className="mc-label">Diagnosis Summary</span>
                <div
                  style={{
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    borderRadius: 11,
                    padding: "12px 14px",
                    whiteSpace: "pre-wrap"
                  }}
                >
                  {record.diagnosis || "—"}
                </div>
              </div>

              <div className="mc-field">
                <span className="mc-label">Medical Advice</span>
                <div
                  style={{
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    borderRadius: 11,
                    padding: "12px 14px",
                    whiteSpace: "pre-wrap"
                  }}
                >
                  {record.advice || "No additional advice recorded"}
                </div>
              </div>

              <div className="mc-field">
                <span className="mc-label">Prescription (Rx)</span>
                <div
                  style={{
                    background: "#f0f9ff",
                    border: "1px solid #bae6fd",
                    borderRadius: 11,
                    padding: "12px 14px",
                    whiteSpace: "pre-wrap",
                    fontWeight: 500
                  }}
                >
                  {record.prescription || "No medication prescribed"}
                </div>
              </div>

              <div className="mc-actions mc-no-print" style={{ marginTop: 6 }}>
                <button
                  type="button"
                  className="mc-btn mc-btn-primary"
                  onClick={() => window.print()}
                >
                  Print Summary / Prescription
                </button>
              </div>
            </div>
          ) : (
            <form className="mc-form" onSubmit={handleSaveDraft}>
              <div className="mc-field">
                <label className="mc-label" htmlFor="clin-diagnosis">
                  Diagnosis Summary<span className="mc-required">*</span>
                </label>
                <textarea
                  id="clin-diagnosis"
                  className={`mc-textarea${
                    fieldErrors.diagnosis ? " mc-input-error" : ""
                  }`}
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  placeholder="Enter clinical findings and primary diagnosis..."
                  maxLength={4000}
                />
                {fieldErrors.diagnosis && (
                  <span className="mc-field-error">{fieldErrors.diagnosis}</span>
                )}
              </div>

              <div className="mc-field">
                <label className="mc-label" htmlFor="clin-advice">
                  Medical Advice &amp; Follow-up
                </label>
                <textarea
                  id="clin-advice"
                  className={`mc-textarea${
                    fieldErrors.advice ? " mc-input-error" : ""
                  }`}
                  value={advice}
                  onChange={(e) => setAdvice(e.target.value)}
                  placeholder="Lifestyle guidance, lab tests recommended, warning signs, or review date..."
                  maxLength={4000}
                />
                {fieldErrors.advice && (
                  <span className="mc-field-error">{fieldErrors.advice}</span>
                )}
              </div>

              <div className="mc-field">
                <label className="mc-label" htmlFor="clin-rx">
                  Prescription (Rx)
                </label>
                <textarea
                  id="clin-rx"
                  className={`mc-textarea${
                    fieldErrors.prescription ? " mc-input-error" : ""
                  }`}
                  value={prescription}
                  onChange={(e) => setPrescription(e.target.value)}
                  placeholder="e.g., Amoxicillin 500mg — 1 capsule TDS after meals for 5 days"
                  maxLength={4000}
                />
                <span className="mc-field-hint">
                  Encrypted at rest with AES-256-GCM. Admin and Manager accounts can never view this record.
                </span>
                {fieldErrors.prescription && (
                  <span className="mc-field-error">
                    {fieldErrors.prescription}
                  </span>
                )}
              </div>

              <div className="mc-actions" style={{ marginTop: 4 }}>
                <button
                  type="submit"
                  className="mc-btn mc-btn-secondary"
                  disabled={saving || ending}
                >
                  {saving ? "Saving..." : "Save Draft Notes"}
                </button>
                <button
                  type="button"
                  className="mc-btn mc-btn-success"
                  disabled={saving || ending}
                  onClick={requestEndAndLock}
                >
                  End &amp; Lock Consultation
                </button>
              </div>
            </form>
          )}
        </>
      )}

      <Modal
        open={lockModalOpen}
        title="End & Lock Clinical Consultation?"
        subtitle="BR-09: Once ended, diagnosis, advice, and prescription become permanently read-only."
        onClose={() => setLockModalOpen(false)}
        footer={
          <>
            <button
              type="button"
              className="mc-btn mc-btn-ghost"
              onClick={() => setLockModalOpen(false)}
            >
              Keep Editing
            </button>
            <button
              type="button"
              className="mc-btn mc-btn-success"
              disabled={ending}
              onClick={() => void handleConfirmEnd()}
            >
              {ending
                ? "Locking..."
                : "Confirm End & Mark Patient Completed"}
            </button>
          </>
        }
      >
        <AlertBanner
          tone="info"
          message={`Ending this consultation will encrypt and lock the record for ${appointment.patientName}, mark Appointment #${appointment.appointmentNumber} as COMPLETED, and make the summary available for the patient to view and print.`}
        />
      </Modal>
    </section>
  );
}


================================================================================
FILE: frontend/src/components/doctor/DoctorCockpit.tsx
================================================================================

"use client";

import "@/styles/portal.css";
import { useCallback, useEffect, useState } from "react";
import { ConsultationPad } from "@/components/doctor/ConsultationPad";
import {
  AlertBanner,
  EmptyState,
  TableSkeleton
} from "@/components/portal/FeedbackStates";
import { Modal } from "@/components/portal/Modal";
import { StatusBadge } from "@/components/portal/StatusBadge";
import {
  buildQuery,
  formatLkr,
  formatTime12h,
  portalRequest,
  todayColomboIso
} from "@/lib/portalClient";
import type {
  DoctorSessionQueue,
  DoctorSessionSummary,
  QueueAppointment
} from "@/types/portal";

export function DoctorCockpit() {
  const [selectedDate, setSelectedDate] = useState(todayColomboIso());
  const [showAllSessions, setShowAllSessions] = useState(false);
  const [colomboTime, setColomboTime] = useState("");

  const [sessions, setSessions] = useState<DoctorSessionSummary[]>([]);
  const [sessionsLoading, setSessionsLoading] = useState(true);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(
    null
  );

  const [queueData, setQueueData] = useState<DoctorSessionQueue | null>(null);
  const [queueLoading, setQueueLoading] = useState(false);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<
    string | null
  >(null);

  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [actionBusy, setActionBusy] = useState(false);
  const [endModalOpen, setEndModalOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-LK", {
        timeZone: "Asia/Colombo",
        weekday: "short",
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date());
      setColomboTime(formatted);
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const loadSessions = useCallback(async () => {
    setSessionsLoading(true);
    setError(null);
    try {
      const qs = buildQuery({
        date: showAllSessions ? undefined : selectedDate,
        all: showAllSessions
      });
      const list = await portalRequest<DoctorSessionSummary[]>(
        `/doctor/sessions${qs}`
      );
      setSessions(list);
      setSelectedSessionId((prev) => {
        if (prev && list.some((s) => s.id === prev)) {
          return prev;
        }
        return list[0]?.id ?? null;
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load your sessions"
      );
      setSessions([]);
      setSelectedSessionId(null);
    } finally {
      setSessionsLoading(false);
    }
  }, [selectedDate, showAllSessions]);

  const loadQueue = useCallback(async (sessionId: string) => {
    setQueueLoading(true);
    setError(null);
    try {
      const data = await portalRequest<DoctorSessionQueue>(
        `/doctor/sessions/${sessionId}/queue`
      );
      setQueueData(data);
      setSelectedAppointmentId((prev) => {
        if (data.session.currentAppointmentId) {
          return data.session.currentAppointmentId;
        }
        if (prev && data.queue.some((a) => a.appointmentId === prev)) {
          return prev;
        }
        return null;
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load patient queue"
      );
      setQueueData(null);
    } finally {
      setQueueLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSessions();
  }, [loadSessions]);

  useEffect(() => {
    if (!selectedSessionId) {
      setQueueData(null);
      setSelectedAppointmentId(null);
      return;
    }
    void loadQueue(selectedSessionId);
  }, [selectedSessionId, loadQueue]);

  function applyQueueUpdate(
    updated: DoctorSessionQueue,
    successMessage: string
  ) {
    setQueueData(updated);
    setSessions((prev) =>
      prev.map((s) => (s.id === updated.session.id ? updated.session : s))
    );
    if (updated.session.currentAppointmentId) {
      setSelectedAppointmentId(updated.session.currentAppointmentId);
    }
    setFeedback(successMessage);
  }

  async function runQueueAction(path: string, successMessage: string) {
    setActionBusy(true);
    setError(null);
    setFeedback(null);
    try {
      const updated = await portalRequest<DoctorSessionQueue>(path, {
        method: "POST"
      });
      applyQueueUpdate(updated, successMessage);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Action failed");
    } finally {
      setActionBusy(false);
    }
  }

  const activeSession = queueData?.session ?? null;
  const queue = queueData?.queue ?? [];
  const inConsultationAppt: QueueAppointment | null =
    queue.find((a) => a.status === "IN_CONSULTATION") ?? null;
  const selectedAppointment: QueueAppointment | null =
    queue.find((a) => a.appointmentId === selectedAppointmentId) ??
    inConsultationAppt;

  const readyStatus =
    activeSession?.sessionType === "PHYSICAL" ? "ARRIVED" : "BOOKED";
  const waitingReadyCount = queue.filter(
    (a) => a.status === readyStatus
  ).length;

  return (
    <main className="mc-shell">
      <header className="mc-hero mc-no-print">
        <div>
          <span className="mc-hero-kicker">
            Lanka Care Hospital · Consultant Clinical Cockpit
          </span>
          <h1>Doctor Workspace &amp; Live Queue</h1>
          <p>
            Run your daily channelling sessions, call waiting patients in order (BR-08), and author AES-256-GCM encrypted clinical notes and prescriptions (BR-09).
          </p>
        </div>
        <div className="mc-hero-meta">
          <div className="mc-clock-pill">
            <span>Asia/Colombo</span>
            <span>·</span>
            <span>{colomboTime || "Loading time..."}</span>
          </div>
        </div>
      </header>

      {feedback && (
        <div className="mc-no-print">
          <AlertBanner
            tone="success"
            message={feedback}
            onDismiss={() => setFeedback(null)}
          />
        </div>
      )}
      {error && (
        <div className="mc-no-print">
          <AlertBanner
            tone="error"
            message={error}
            onDismiss={() => setError(null)}
          />
        </div>
      )}

      {/* Session Picker Bar */}
      <section className="mc-panel mc-no-print" style={{ marginBottom: 20 }}>
        <div className="mc-panel-header">
          <div>
            <h2 className="mc-panel-title">My Channelling Sessions</h2>
            <p className="mc-panel-subtitle">
              Only sessions assigned to your consultant profile are shown (server-enforced ownership).
            </p>
          </div>
          <div className="mc-actions">
            <input
              type="date"
              className="mc-input"
              style={{ width: "auto" }}
              value={selectedDate}
              disabled={showAllSessions}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
            <button
              type="button"
              className={`mc-btn ${
                !showAllSessions && selectedDate === todayColomboIso()
                  ? "mc-btn-primary"
                  : "mc-btn-secondary"
              }`}
              onClick={() => {
                setShowAllSessions(false);
                setSelectedDate(todayColomboIso());
              }}
            >
              Today
            </button>
            <button
              type="button"
              className={`mc-btn ${
                showAllSessions ? "mc-btn-primary" : "mc-btn-ghost"
              }`}
              onClick={() => setShowAllSessions((prev) => !prev)}
            >
              {showAllSessions ? "Showing All Dates" : "View All Dates"}
            </button>
            <button
              type="button"
              className="mc-btn mc-btn-ghost"
              onClick={() => void loadSessions()}
            >
              Refresh
            </button>
          </div>
        </div>

        {sessionsLoading ? (
          <TableSkeleton rows={2} />
        ) : sessions.length === 0 ? (
          <EmptyState
            title={
              showAllSessions
                ? "No sessions assigned yet"
                : `No sessions scheduled for ${selectedDate}`
            }
            description="Pick another date or click 'View All Dates' to see your upcoming and past clinics."
            action={
              !showAllSessions ? (
                <button
                  type="button"
                  className="mc-btn mc-btn-primary"
                  onClick={() => setShowAllSessions(true)}
                >
                  View All My Sessions
                </button>
              ) : undefined
            }
          />
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: 12
            }}
          >
            {sessions.map((s) => {
              const isSelected = s.id === selectedSessionId;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSessionId(s.id)}
                  style={{
                    textAlign: "left",
                    padding: "14px 16px",
                    borderRadius: 14,
                    cursor: "pointer",
                    background: isSelected
                      ? "linear-gradient(135deg, #e0f2fe 0%, #ffffff 100%)"
                      : "#fafdff",
                    border: isSelected
                      ? "2px solid #0284c7"
                      : "1px solid #dbeafe",
                    color: "#0f2942",
                    boxShadow: isSelected
                      ? "0 8px 20px rgba(2, 132, 199, 0.14)"
                      : "none"
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 8
                    }}
                  >
                    <StatusBadge value={s.status} />
                    <StatusBadge value={s.sessionType} />
                  </div>
                  <div className="mc-cell-main">
                    {s.sessionDate} · {formatTime12h(s.startTime)} –{" "}
                    {formatTime12h(s.endTime)}
                  </div>
                  <div className="mc-cell-sub">
                    {s.sessionType === "PHYSICAL"
                      ? s.roomName ?? "Assigned Room"
                      : "Online Consultation Room"}{" "}
                    · {s.totalActiveBookings}/{s.maxPatients} booked
                  </div>
                  <div className="mc-cell-sub">
                    {formatLkr(s.fee)}
                    {s.delayMinutes > 0 ? ` · Delayed +${s.delayMinutes}m` : ""}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {activeSession && (
        <>
          {/* KPI Summary Strip for Selected Session */}
          <section
            className="mc-stats-grid mc-no-print"
            aria-label="Session queue statistics"
          >
            <div className="mc-stat-card">
              <div className="mc-stat-label">Active Bookings</div>
              <div className="mc-stat-value">
                {activeSession.totalActiveBookings}
              </div>
              <div className="mc-stat-sub">
                Max capacity: {activeSession.maxPatients}
              </div>
            </div>
            <div className="mc-stat-card">
              <div className="mc-stat-label">
                {activeSession.sessionType === "PHYSICAL"
                  ? "Arrived & Waiting"
                  : "Booked & Ready"}
              </div>
              <div className="mc-stat-value">{waitingReadyCount}</div>
              <div className="mc-stat-sub">
                {activeSession.sessionType === "PHYSICAL"
                  ? "Checked in at reception"
                  : "Ready for online call"}
              </div>
            </div>
            <div className="mc-stat-card">
              <div className="mc-stat-label">Completed</div>
              <div className="mc-stat-value">{activeSession.completedCount}</div>
              <div className="mc-stat-sub">Consultations finished</div>
            </div>
            <div className="mc-stat-card">
              <div className="mc-stat-label">No-Show</div>
              <div className="mc-stat-value">{activeSession.noShowCount}</div>
              <div className="mc-stat-sub">Missed appointments</div>
            </div>
          </section>

          {/* Two-column Cockpit: Left Queue + Right Clinical Pad */}
          <div className="mc-cockpit">
            {/* LEFT COLUMN: Now Serving + Patient Queue Call List */}
            <div className="mc-no-print">
              <div className="mc-serving-card">
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 14
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: "0.78rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        opacity: 0.9,
                        fontWeight: 700
                      }}
                    >
                      Now Serving
                    </div>
                    <div className="mc-serving-number">
                      {activeSession.nowServing !== null
                        ? `#${activeSession.nowServing}`
                        : "—"}
                    </div>
                    <div style={{ fontSize: "0.9rem", marginTop: 6, opacity: 0.95 }}>
                      {inConsultationAppt
                        ? `${inConsultationAppt.patientName} (${inConsultationAppt.bookingReference})`
                        : activeSession.status === "IN_PROGRESS"
                          ? "Ready to call the next patient in queue"
                          : `Session status: ${activeSession.status.replaceAll("_", " ")}`}
                    </div>
                  </div>

                  <div className="mc-actions">
                    {(activeSession.status === "SCHEDULED" ||
                      activeSession.status === "OPEN") && (
                      <button
                        type="button"
                        className="mc-btn mc-btn-success"
                        disabled={actionBusy}
                        onClick={() =>
                          void runQueueAction(
                            `/doctor/sessions/${activeSession.id}/start`,
                            "Session started! You can now call waiting patients."
                          )
                        }
                      >
                        Start Session
                      </button>
                    )}

                    {activeSession.status === "IN_PROGRESS" && (
                      <>
                        <button
                          type="button"
                          className="mc-btn"
                          style={{
                            background: "#ffffff",
                            color: "#0369a1",
                            fontWeight: 700
                          }}
                          disabled={
                            actionBusy ||
                            inConsultationAppt !== null ||
                            waitingReadyCount === 0
                          }
                          onClick={() =>
                            void runQueueAction(
                              `/doctor/sessions/${activeSession.id}/call-next`,
                              "Called next patient and opened clinical consultation pad."
                            )
                          }
                        >
                          Call Next Patient
                        </button>
                        <button
                          type="button"
                          className="mc-btn mc-btn-danger"
                          disabled={actionBusy || inConsultationAppt !== null}
                          onClick={() => setEndModalOpen(true)}
                        >
                          End Session
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <section className="mc-panel">
                <div className="mc-panel-header">
                  <div>
                    <h2 className="mc-panel-title">Patient Queue Call List</h2>
                    <p className="mc-panel-subtitle">
                      {activeSession.sessionType === "PHYSICAL"
                        ? "BR-08: Physical patients must check in as ARRIVED at reception before being called."
                        : "BR-08: Online patients move directly from BOOKED to IN CONSULTATION."}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="mc-btn mc-btn-ghost mc-btn-sm"
                    onClick={() => void loadQueue(activeSession.id)}
                  >
                    Reload Queue
                  </button>
                </div>

                {queueLoading ? (
                  <TableSkeleton rows={5} />
                ) : queue.length === 0 ? (
                  <EmptyState
                    title="No appointments in this session yet"
                    description="Booked patients will appear here in appointment number order."
                  />
                ) : (
                  <div className="mc-table-wrap">
                    <table className="mc-table" style={{ minWidth: 560 }}>
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Patient &amp; Payment</th>
                          <th>Est. Time</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {queue.map((item) => {
                          const isSelected =
                            selectedAppointment?.appointmentId ===
                            item.appointmentId;
                          const canCallRow =
                            activeSession.status === "IN_PROGRESS" &&
                            inConsultationAppt === null &&
                            item.status === readyStatus;
                          const canMarkNoShow =
                            activeSession.status === "IN_PROGRESS" &&
                            (item.status === "BOOKED" ||
                              item.status === "ARRIVED" ||
                              item.status === "IN_CONSULTATION");

                          return (
                            <tr
                              key={item.appointmentId}
                              style={
                                isSelected
                                  ? { background: "#f0f9ff" }
                                  : undefined
                              }
                            >
                              <td>
                                <div className="mc-cell-main">
                                  #{item.appointmentNumber}
                                </div>
                              </td>
                              <td>
                                <div className="mc-cell-main">
                                  {item.patientName}
                                </div>
                                <div className="mc-cell-sub">
                                  {item.bookingReference} ·{" "}
                                  {item.paymentStatus}
                                </div>
                              </td>
                              <td>
                                <div className="mc-cell-sub">
                                  {formatTime12h(item.estimatedTime)}
                                </div>
                              </td>
                              <td>
                                <StatusBadge value={item.status} />
                              </td>
                              <td>
                                <div className="mc-actions">
                                  {canCallRow && (
                                    <button
                                      type="button"
                                      className="mc-btn mc-btn-primary mc-btn-sm"
                                      disabled={actionBusy}
                                      onClick={() =>
                                        void runQueueAction(
                                          `/doctor/sessions/${activeSession.id}/appointments/${item.appointmentId}/call`,
                                          `Called #${item.appointmentNumber} (${item.patientName}).`
                                        )
                                      }
                                    >
                                      Call
                                    </button>
                                  )}

                                  {item.status === "IN_CONSULTATION" && (
                                    <>
                                      <button
                                        type="button"
                                        className="mc-btn mc-btn-secondary mc-btn-sm"
                                        onClick={() =>
                                          setSelectedAppointmentId(
                                            item.appointmentId
                                          )
                                        }
                                      >
                                        Open Notes
                                      </button>
                                      <button
                                        type="button"
                                        className="mc-btn mc-btn-success mc-btn-sm"
                                        disabled={actionBusy}
                                        onClick={() =>
                                          void runQueueAction(
                                            `/doctor/sessions/${activeSession.id}/appointments/${item.appointmentId}/complete`,
                                            `Marked #${item.appointmentNumber} COMPLETED and locked consultation.`
                                          )
                                        }
                                      >
                                        Complete
                                      </button>
                                    </>
                                  )}

                                  {(item.status === "COMPLETED" ||
                                    item.hasConsultation) &&
                                    item.status !== "IN_CONSULTATION" && (
                                      <button
                                        type="button"
                                        className="mc-btn mc-btn-secondary mc-btn-sm"
                                        onClick={() =>
                                          setSelectedAppointmentId(
                                            item.appointmentId
                                          )
                                        }
                                      >
                                        View Notes
                                      </button>
                                    )}

                                  {canMarkNoShow && (
                                    <button
                                      type="button"
                                      className="mc-btn mc-btn-danger mc-btn-sm"
                                      disabled={actionBusy}
                                      onClick={() =>
                                        void runQueueAction(
                                          `/doctor/sessions/${activeSession.id}/appointments/${item.appointmentId}/no-show`,
                                          `Marked #${item.appointmentNumber} as NO_SHOW.`
                                        )
                                      }
                                    >
                                      No-Show
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </div>

            {/* RIGHT COLUMN: Encrypted Clinical Consultation Pad */}
            <ConsultationPad
              appointment={selectedAppointment}
              onConsultationEnded={async () => {
                if (activeSession) {
                  await loadQueue(activeSession.id);
                  await loadSessions();
                }
              }}
            />
          </div>
        </>
      )}

      <Modal
        open={endModalOpen}
        title="End Channelling Session?"
        subtitle="Marks this session as COMPLETED and closes the live queue."
        onClose={() => setEndModalOpen(false)}
        footer={
          <>
            <button
              type="button"
              className="mc-btn mc-btn-ghost"
              onClick={() => setEndModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="mc-btn mc-btn-danger-solid"
              disabled={actionBusy}
              onClick={async () => {
                if (!activeSession) {
                  return;
                }
                setEndModalOpen(false);
                await runQueueAction(
                  `/doctor/sessions/${activeSession.id}/end`,
                  "Session marked COMPLETED and public catalog cache refreshed."
                );
              }}
            >
              Yes, End Session
            </button>
          </>
        }
      >
        <AlertBanner
          tone="info"
          message="Make sure all waiting patients have been seen or marked as NO_SHOW before ending the session."
        />
      </Modal>
    </main>
  );
}


================================================================================
FILE: frontend/src/components/LogoutButton.tsx
================================================================================

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function handleLogout() {
    setPending(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // quiet fallback
    } finally {
      router.push("/login");
      router.refresh();
    }
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={pending}
      style={{
        background: "transparent",
        color: "inherit",
        border: "1px solid currentColor",
        padding: "6px 14px",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "0.88rem"
      }}
    >
      {pending ? "Logging out…" : "Log out"}
    </button>
  );
}


================================================================================
FILE: frontend/src/components/manager/DoctorsTab.tsx
================================================================================

"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  AlertBanner,
  EmptyState,
  TableSkeleton
} from "@/components/portal/FeedbackStates";
import { Modal } from "@/components/portal/Modal";
import { PaginationBar } from "@/components/portal/PaginationBar";
import { StatusBadge } from "@/components/portal/StatusBadge";
import {
  buildQuery,
  formatLkr,
  PortalApiError,
  portalRequest
} from "@/lib/portalClient";
import type {
  DoctorProfile,
  DoctorUserOption,
  PageResponse,
  Specialisation
} from "@/types/portal";

const SLMC_REGEX = /^(SLMC[- ]?)?\d{4,6}$/i;

interface DoctorsTabProps {
  onChanged?: () => void;
}

export function DoctorsTab({ onChanged }: DoctorsTabProps) {
  const [data, setData] = useState<PageResponse<DoctorProfile> | null>(null);
  const [specialisations, setSpecialisations] = useState<Specialisation[]>([]);
  const [availableUsers, setAvailableUsers] = useState<DoctorUserOption[]>([]);

  const [search, setSearch] = useState("");
  const [querySearch, setQuerySearch] = useState("");
  const [filterSpecId, setFilterSpecId] = useState("");
  const [filterActive, setFilterActive] = useState("");
  const [page, setPage] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<DoctorProfile | null>(null);
  const [userId, setUserId] = useState("");
  const [fullName, setFullName] = useState("");
  const [specialisationId, setSpecialisationId] = useState("");
  const [slmcNumber, setSlmcNumber] = useState("");
  const [qualifications, setQualifications] = useState("");
  const [consultationFee, setConsultationFee] = useState("");
  const [bio, setBio] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const loadDoctors = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = buildQuery({
        search: querySearch,
        specialisationId: filterSpecId || undefined,
        active: filterActive === "" ? undefined : filterActive,
        page,
        size: 10
      });
      const res = await portalRequest<PageResponse<DoctorProfile>>(
        `/manager/doctors${qs}`
      );
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load doctors");
    } finally {
      setLoading(false);
    }
  }, [querySearch, filterSpecId, filterActive, page]);

  const loadLookups = useCallback(async () => {
    try {
      const [specs, users] = await Promise.all([
        portalRequest<Specialisation[]>("/manager/specialisations/active"),
        portalRequest<DoctorUserOption[]>("/manager/doctors/available-users")
      ]);
      setSpecialisations(specs);
      setAvailableUsers(users);
    } catch {
      // Handled when opening modal if empty
    }
  }, []);

  useEffect(() => {
    void loadDoctors();
  }, [loadDoctors]);

  useEffect(() => {
    void loadLookups();
  }, [loadLookups]);

  async function openCreate() {
    await loadLookups();
    setEditing(null);
    setUserId("");
    setFullName("");
    setSpecialisationId(specialisations[0]?.id ?? "");
    setSlmcNumber("");
    setQualifications("");
    setConsultationFee("3500.00");
    setBio("");
    setFieldErrors({});
    setFormError(null);
    setModalOpen(true);
  }

  function openEdit(doc: DoctorProfile) {
    setEditing(doc);
    setUserId(doc.userId);
    setFullName(doc.fullName);
    setSpecialisationId(doc.specialisationId);
    setSlmcNumber(doc.slmcNumber);
    setQualifications(doc.qualifications);
    setConsultationFee(String(doc.consultationFee));
    setBio(doc.bio ?? "");
    setFieldErrors({});
    setFormError(null);
    setModalOpen(true);
  }

  function handleUserSelection(selectedId: string) {
    setUserId(selectedId);
    const picked = availableUsers.find((u) => u.userId === selectedId);
    if (picked) {
      setFullName(picked.fullName);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!editing && !userId) {
      nextErrors.userId = "Select a doctor account created by Admin";
    }
    if (!fullName.trim()) {
      nextErrors.fullName = "Doctor full name is required";
    }
    if (!specialisationId) {
      nextErrors.specialisationId = "Specialisation is required";
    }
    if (!slmcNumber.trim()) {
      nextErrors.slmcNumber = "SLMC registration number is required";
    } else if (!SLMC_REGEX.test(slmcNumber.trim())) {
      nextErrors.slmcNumber =
        "Use 4 to 6 digits, optionally prefixed with SLMC- (e.g., SLMC-12345)";
    }
    if (!qualifications.trim()) {
      nextErrors.qualifications = "Qualifications are required";
    }
    const parsedFee = Number(consultationFee);
    if (!consultationFee.trim() || Number.isNaN(parsedFee) || parsedFee <= 0) {
      nextErrors.consultationFee = "Enter a valid fee greater than 0 LKR";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setFieldErrors({});
    setFormError(null);
    try {
      const commonPayload = {
        fullName: fullName.trim(),
        specialisationId,
        slmcNumber: slmcNumber.trim(),
        qualifications: qualifications.trim(),
        consultationFee: parsedFee,
        bio: bio.trim() || null
      };

      if (editing) {
        await portalRequest<DoctorProfile>(`/manager/doctors/${editing.id}`, {
          method: "PUT",
          body: JSON.stringify(commonPayload)
        });
        setFeedback(
          `Updated profile for ${commonPayload.fullName} and refreshed public doctor cache.`
        );
      } else {
        await portalRequest<DoctorProfile>("/manager/doctors", {
          method: "POST",
          body: JSON.stringify({ ...commonPayload, userId })
        });
        setFeedback(
          `Created doctor profile for ${commonPayload.fullName} and refreshed public doctor cache.`
        );
      }

      setModalOpen(false);
      await Promise.all([loadDoctors(), loadLookups()]);
      onChanged?.();
    } catch (err) {
      if (err instanceof PortalApiError) {
        setFieldErrors(err.fields);
        setFormError(err.message);
      } else {
        setFormError("Unable to save doctor profile");
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleStatus(doc: DoctorProfile) {
    setTogglingId(doc.id);
    setError(null);
    try {
      await portalRequest<DoctorProfile>(`/manager/doctors/${doc.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ active: !doc.active })
      });
      setFeedback(
        `${doc.fullName} is now ${!doc.active ? "Active" : "Inactive"}. Public catalog cache updated.`
      );
      await loadDoctors();
      onChanged?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to update doctor status"
      );
    } finally {
      setTogglingId(null);
    }
  }

  return (
    <section className="mc-panel">
      <div className="mc-panel-header">
        <div>
          <h2 className="mc-panel-title">Consultant Doctor Profiles</h2>
          <p className="mc-panel-subtitle">
            Manage visiting consultants, SLMC registrations, qualifications, and consultation fees in LKR.
          </p>
        </div>
        <button
          type="button"
          className="mc-btn mc-btn-primary"
          onClick={() => void openCreate()}
        >
          + Add Doctor Profile
        </button>
      </div>

      {feedback && (
        <AlertBanner
          tone="success"
          message={feedback}
          onDismiss={() => setFeedback(null)}
        />
      )}
      {error && (
        <AlertBanner
          tone="error"
          message={error}
          onDismiss={() => setError(null)}
        />
      )}

      <form
        className="mc-toolbar"
        onSubmit={(e) => {
          e.preventDefault();
          setPage(0);
          setQuerySearch(search.trim());
        }}
      >
        <input
          type="search"
          className="mc-input mc-search-input"
          placeholder="Search doctor name, SLMC number, or specialisation..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="mc-select"
          value={filterSpecId}
          onChange={(e) => {
            setFilterSpecId(e.target.value);
            setPage(0);
          }}
        >
          <option value="">All Specialisations</option>
          {specialisations.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <select
          className="mc-select"
          value={filterActive}
          onChange={(e) => {
            setFilterActive(e.target.value);
            setPage(0);
          }}
        >
          <option value="">All Statuses</option>
          <option value="true">Active Only</option>
          <option value="false">Inactive Only</option>
        </select>
        <button type="submit" className="mc-btn mc-btn-secondary">
          Filter
        </button>
      </form>

      {loading ? (
        <TableSkeleton rows={5} />
      ) : !data || data.items.length === 0 ? (
        <EmptyState
          title="No doctor profiles match your filter"
          description="Link an Admin-created DOCTOR account to create a consultant profile."
          action={
            <button
              type="button"
              className="mc-btn mc-btn-primary"
              onClick={() => void openCreate()}
            >
              + Add Doctor Profile
            </button>
          }
        />
      ) : (
        <>
          <div className="mc-table-wrap">
            <table className="mc-table">
              <thead>
                <tr>
                  <th>Consultant</th>
                  <th>SLMC &amp; Department</th>
                  <th>Qualifications</th>
                  <th>Fee</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((doc) => (
                  <tr key={doc.id}>
                    <td>
                      <div className="mc-cell-main">{doc.fullName}</div>
                      <div className="mc-cell-sub">{doc.email}</div>
                    </td>
                    <td>
                      <div className="mc-cell-main">{doc.slmcNumber}</div>
                      <div className="mc-cell-sub">{doc.specialisationName}</div>
                    </td>
                    <td>
                      <div className="mc-cell-sub">{doc.qualifications}</div>
                    </td>
                    <td>
                      <div className="mc-cell-main">
                        {formatLkr(doc.consultationFee)}
                      </div>
                    </td>
                    <td>
                      <StatusBadge value={doc.active ? "ACTIVE" : "INACTIVE"} />
                    </td>
                    <td>
                      <div className="mc-actions">
                        <button
                          type="button"
                          className="mc-btn mc-btn-secondary mc-btn-sm"
                          onClick={() => openEdit(doc)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className={`mc-btn mc-btn-sm ${
                            doc.active ? "mc-btn-danger" : "mc-btn-success"
                          }`}
                          disabled={togglingId === doc.id}
                          onClick={() => void toggleStatus(doc)}
                        >
                          {togglingId === doc.id
                            ? "Saving..."
                            : doc.active
                              ? "Deactivate"
                              : "Activate"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <PaginationBar
            page={data.page}
            size={data.size}
            totalElements={data.totalElements}
            totalPages={data.totalPages}
            onPageChange={setPage}
          />
        </>
      )}

      <Modal
        open={modalOpen}
        title={editing ? "Edit Doctor Profile" : "Create Doctor Profile"}
        subtitle="SLMC numbers are validated and normalised automatically (e.g., SLMC-12345)."
        onClose={() => setModalOpen(false)}
        footer={
          <>
            <button
              type="button"
              className="mc-btn mc-btn-ghost"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              form="mc-doctor-form"
              className="mc-btn mc-btn-primary"
              disabled={submitting || (!editing && availableUsers.length === 0)}
            >
              {submitting
                ? "Saving..."
                : editing
                  ? "Save Profile"
                  : "Create Profile"}
            </button>
          </>
        }
      >
        <form id="mc-doctor-form" className="mc-form" onSubmit={handleSubmit}>
          {formError && <AlertBanner tone="error" message={formError} />}

          {!editing && (
            <div className="mc-field">
              <label className="mc-label" htmlFor="doc-user">
                Doctor User Account<span className="mc-required">*</span>
              </label>
              {availableUsers.length === 0 ? (
                <AlertBanner
                  tone="info"
                  message="No unassigned DOCTOR accounts found. Ask an IT Admin to create a new DOCTOR login account first."
                />
              ) : (
                <select
                  id="doc-user"
                  className={`mc-select${
                    fieldErrors.userId ? " mc-input-error" : ""
                  }`}
                  value={userId}
                  onChange={(e) => handleUserSelection(e.target.value)}
                >
                  <option value="">-- Select a DOCTOR account --</option>
                  {availableUsers.map((u) => (
                    <option key={u.userId} value={u.userId}>
                      {u.fullName} ({u.email})
                    </option>
                  ))}
                </select>
              )}
              {fieldErrors.userId && (
                <span className="mc-field-error">{fieldErrors.userId}</span>
              )}
            </div>
          )}

          <div className="mc-form-row">
            <div className="mc-field">
              <label className="mc-label" htmlFor="doc-name">
                Full Name<span className="mc-required">*</span>
              </label>
              <input
                id="doc-name"
                className={`mc-input${
                  fieldErrors.fullName ? " mc-input-error" : ""
                }`}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Dr. Nimal Silva"
              />
              {fieldErrors.fullName && (
                <span className="mc-field-error">{fieldErrors.fullName}</span>
              )}
            </div>

            <div className="mc-field">
              <label className="mc-label" htmlFor="doc-slmc">
                SLMC Reg. Number<span className="mc-required">*</span>
              </label>
              <input
                id="doc-slmc"
                className={`mc-input${
                  fieldErrors.slmcNumber ? " mc-input-error" : ""
                }`}
                value={slmcNumber}
                onChange={(e) => setSlmcNumber(e.target.value)}
                placeholder="SLMC-12345"
              />
              <span className="mc-field-hint">
                4–6 digits, optional SLMC- prefix
              </span>
              {fieldErrors.slmcNumber && (
                <span className="mc-field-error">{fieldErrors.slmcNumber}</span>
              )}
            </div>
          </div>

          <div className="mc-form-row">
            <div className="mc-field">
              <label className="mc-label" htmlFor="doc-spec">
                Specialisation<span className="mc-required">*</span>
              </label>
              <select
                id="doc-spec"
                className={`mc-select${
                  fieldErrors.specialisationId ? " mc-input-error" : ""
                }`}
                value={specialisationId}
                onChange={(e) => setSpecialisationId(e.target.value)}
              >
                <option value="">-- Select Specialisation --</option>
                {specialisations.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              {fieldErrors.specialisationId && (
                <span className="mc-field-error">
                  {fieldErrors.specialisationId}
                </span>
              )}
            </div>

            <div className="mc-field">
              <label className="mc-label" htmlFor="doc-fee">
                Consultation Fee (LKR)<span className="mc-required">*</span>
              </label>
              <input
                id="doc-fee"
                type="number"
                step="0.01"
                min="0.01"
                className={`mc-input${
                  fieldErrors.consultationFee ? " mc-input-error" : ""
                }`}
                value={consultationFee}
                onChange={(e) => setConsultationFee(e.target.value)}
                placeholder="3500.00"
              />
              {fieldErrors.consultationFee && (
                <span className="mc-field-error">
                  {fieldErrors.consultationFee}
                </span>
              )}
            </div>
          </div>

          <div className="mc-field">
            <label className="mc-label" htmlFor="doc-qual">
              Qualifications<span className="mc-required">*</span>
            </label>
            <input
              id="doc-qual"
              className={`mc-input${
                fieldErrors.qualifications ? " mc-input-error" : ""
              }`}
              value={qualifications}
              onChange={(e) => setQualifications(e.target.value)}
              placeholder="MBBS (Colombo), MD, MRCP (UK)"
            />
            {fieldErrors.qualifications && (
              <span className="mc-field-error">
                {fieldErrors.qualifications}
              </span>
            )}
          </div>

          <div className="mc-field">
            <label className="mc-label" htmlFor="doc-bio">
              Consultant Bio
            </label>
            <textarea
              id="doc-bio"
              className={`mc-textarea${fieldErrors.bio ? " mc-input-error" : ""}`}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Clinical experience, areas of interest, and hospital affiliations"
            />
            {fieldErrors.bio && (
              <span className="mc-field-error">{fieldErrors.bio}</span>
            )}
          </div>
        </form>
      </Modal>
    </section>
  );
}


================================================================================
FILE: frontend/src/components/manager/ManagerPortal.tsx
================================================================================

"use client";

import "@/styles/portal.css";
import { useCallback, useEffect, useState } from "react";
import { DoctorsTab } from "@/components/manager/DoctorsTab";
import { RoomsTab } from "@/components/manager/RoomsTab";
import { SessionsTab } from "@/components/manager/SessionsTab";
import { SpecialisationsTab } from "@/components/manager/SpecialisationsTab";
import { portalRequest } from "@/lib/portalClient";
import type {
  ChannelSession,
  DoctorProfile,
  PageResponse,
  Room,
  Specialisation
} from "@/types/portal";

type ManagerTabKey = "sessions" | "doctors" | "rooms" | "specialisations";

interface PortalSummary {
  sessions: number;
  doctors: number;
  rooms: number;
  specialisations: number;
}

export function ManagerPortal() {
  const [activeTab, setActiveTab] = useState<ManagerTabKey>("sessions");
  const [colomboTime, setColomboTime] = useState("");
  const [summary, setSummary] = useState<PortalSummary>({
    sessions: 0,
    doctors: 0,
    rooms: 0,
    specialisations: 0
  });

  const refreshSummary = useCallback(async () => {
    try {
      const [sessRes, docRes, roomRes, specRes] = await Promise.all([
        portalRequest<PageResponse<ChannelSession>>(
          "/manager/sessions?page=0&size=1"
        ),
        portalRequest<PageResponse<DoctorProfile>>(
          "/manager/doctors?page=0&size=1"
        ),
        portalRequest<PageResponse<Room>>("/manager/rooms?page=0&size=1"),
        portalRequest<PageResponse<Specialisation>>(
          "/manager/specialisations?page=0&size=1"
        )
      ]);
      setSummary({
        sessions: sessRes.totalElements,
        doctors: docRes.totalElements,
        rooms: roomRes.totalElements,
        specialisations: specRes.totalElements
      });
    } catch {
      // Tab-level alerts display API errors
    }
  }, []);

  useEffect(() => {
    void refreshSummary();
  }, [refreshSummary]);

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-LK", {
        timeZone: "Asia/Colombo",
        weekday: "short",
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date());
      setColomboTime(formatted);
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="mc-shell">
      <header className="mc-hero">
        <div>
          <span className="mc-hero-kicker">
            Lanka Care Hospital · Channelling Centre Desk
          </span>
          <h1>Manager Operations Portal</h1>
          <p>
            Configure clinical departments, physical rooms, consultant profiles with SLMC validation, and clash-free channelling sessions. Clinical consultation notes remain strictly restricted to doctors and patients.
          </p>
        </div>
        <div className="mc-hero-meta">
          <div className="mc-clock-pill" title="Hospital timezone (BR-11)">
            <span>Asia/Colombo</span>
            <span>·</span>
            <span>{colomboTime || "Loading time..."}</span>
          </div>
        </div>
      </header>

      <section className="mc-stats-grid" aria-label="Hospital catalog summary">
        <div className="mc-stat-card">
          <div className="mc-stat-label">Scheduled Sessions</div>
          <div className="mc-stat-value">{summary.sessions}</div>
          <div className="mc-stat-sub">Physical &amp; online clinics</div>
        </div>
        <div className="mc-stat-card">
          <div className="mc-stat-label">Consultant Doctors</div>
          <div className="mc-stat-value">{summary.doctors}</div>
          <div className="mc-stat-sub">SLMC-verified profiles</div>
        </div>
        <div className="mc-stat-card">
          <div className="mc-stat-label">Consultation Rooms</div>
          <div className="mc-stat-value">{summary.rooms}</div>
          <div className="mc-stat-sub">Overlap-checked rooms</div>
        </div>
        <div className="mc-stat-card">
          <div className="mc-stat-label">Specialisations</div>
          <div className="mc-stat-value">{summary.specialisations}</div>
          <div className="mc-stat-sub">Cached public departments</div>
        </div>
      </section>

      <nav className="mc-tabs" aria-label="Manager sections">
        <button
          type="button"
          className={`mc-tab${activeTab === "sessions" ? " mc-tab-active" : ""}`}
          onClick={() => setActiveTab("sessions")}
        >
          Channelling Sessions
        </button>
        <button
          type="button"
          className={`mc-tab${activeTab === "doctors" ? " mc-tab-active" : ""}`}
          onClick={() => setActiveTab("doctors")}
        >
          Doctor Profiles
        </button>
        <button
          type="button"
          className={`mc-tab${activeTab === "rooms" ? " mc-tab-active" : ""}`}
          onClick={() => setActiveTab("rooms")}
        >
          Rooms
        </button>
        <button
          type="button"
          className={`mc-tab${
            activeTab === "specialisations" ? " mc-tab-active" : ""
          }`}
          onClick={() => setActiveTab("specialisations")}
        >
          Specialisations
        </button>
      </nav>

      {activeTab === "sessions" && <SessionsTab onChanged={refreshSummary} />}
      {activeTab === "doctors" && <DoctorsTab onChanged={refreshSummary} />}
      {activeTab === "rooms" && <RoomsTab onChanged={refreshSummary} />}
      {activeTab === "specialisations" && (
        <SpecialisationsTab onChanged={refreshSummary} />
      )}
    </main>
  );
}


================================================================================
FILE: frontend/src/components/manager/RoomsTab.tsx
================================================================================

"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  AlertBanner,
  EmptyState,
  TableSkeleton
} from "@/components/portal/FeedbackStates";
import { Modal } from "@/components/portal/Modal";
import { PaginationBar } from "@/components/portal/PaginationBar";
import { StatusBadge } from "@/components/portal/StatusBadge";
import {
  buildQuery,
  PortalApiError,
  portalRequest
} from "@/lib/portalClient";
import type { PageResponse, Room } from "@/types/portal";

interface RoomsTabProps {
  onChanged?: () => void;
}

export function RoomsTab({ onChanged }: RoomsTabProps) {
  const [data, setData] = useState<PageResponse<Room> | null>(null);
  const [search, setSearch] = useState("");
  const [querySearch, setQuerySearch] = useState("");
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Room | null>(null);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = buildQuery({ search: querySearch, page, size: 10 });
      const res = await portalRequest<PageResponse<Room>>(
        `/manager/rooms${qs}`
      );
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load rooms");
    } finally {
      setLoading(false);
    }
  }, [querySearch, page]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  function openCreate() {
    setEditing(null);
    setName("");
    setLocation("");
    setFieldErrors({});
    setFormError(null);
    setModalOpen(true);
  }

  function openEdit(room: Room) {
    setEditing(room);
    setName(room.name);
    setLocation(room.location ?? "");
    setFieldErrors({});
    setFormError(null);
    setModalOpen(true);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) {
      nextErrors.name = "Room name is required";
    } else if (name.trim().length > 40) {
      nextErrors.name = "Room name must be at most 40 characters";
    }
    if (location.trim().length > 120) {
      nextErrors.location = "Location must be at most 120 characters";
    }
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setFieldErrors({});
    setFormError(null);
    try {
      const payload = {
        name: name.trim(),
        location: location.trim() || null
      };
      if (editing) {
        await portalRequest<Room>(`/manager/rooms/${editing.id}`, {
          method: "PUT",
          body: JSON.stringify(payload)
        });
        setFeedback(`Updated room "${payload.name}".`);
      } else {
        await portalRequest<Room>("/manager/rooms", {
          method: "POST",
          body: JSON.stringify(payload)
        });
        setFeedback(`Created room "${payload.name}".`);
      }
      setModalOpen(false);
      await loadData();
      onChanged?.();
    } catch (err) {
      if (err instanceof PortalApiError) {
        setFieldErrors(err.fields);
        setFormError(err.message);
      } else {
        setFormError("Unable to save room");
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleStatus(room: Room) {
    setTogglingId(room.id);
    setError(null);
    try {
      await portalRequest<Room>(`/manager/rooms/${room.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ active: !room.active })
      });
      setFeedback(
        `${room.name} is now ${!room.active ? "Active" : "Inactive"}.`
      );
      await loadData();
      onChanged?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to update room status"
      );
    } finally {
      setTogglingId(null);
    }
  }

  return (
    <section className="mc-panel">
      <div className="mc-panel-header">
        <div>
          <h2 className="mc-panel-title">Consultation Rooms</h2>
          <p className="mc-panel-subtitle">
            Physical rooms assigned to in-hospital channelling sessions with automatic overlap protection (BR-02).
          </p>
        </div>
        <button
          type="button"
          className="mc-btn mc-btn-primary"
          onClick={openCreate}
        >
          + Add Room
        </button>
      </div>

      {feedback && (
        <AlertBanner
          tone="success"
          message={feedback}
          onDismiss={() => setFeedback(null)}
        />
      )}
      {error && (
        <AlertBanner
          tone="error"
          message={error}
          onDismiss={() => setError(null)}
        />
      )}

      <form
        className="mc-toolbar"
        onSubmit={(e) => {
          e.preventDefault();
          setPage(0);
          setQuerySearch(search.trim());
        }}
      >
        <input
          type="search"
          className="mc-input mc-search-input"
          placeholder="Search room name (e.g., Room 101, Wing B)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className="mc-btn mc-btn-secondary">
          Search
        </button>
        {querySearch && (
          <button
            type="button"
            className="mc-btn mc-btn-ghost"
            onClick={() => {
              setSearch("");
              setQuerySearch("");
              setPage(0);
            }}
          >
            Reset
          </button>
        )}
      </form>

      {loading ? (
        <TableSkeleton rows={5} />
      ) : !data || data.items.length === 0 ? (
        <EmptyState
          title="No consultation rooms found"
          description="Create consultation rooms so managers can schedule physical channelling sessions."
          action={
            <button
              type="button"
              className="mc-btn mc-btn-primary"
              onClick={openCreate}
            >
              + Add First Room
            </button>
          }
        />
      ) : (
        <>
          <div className="mc-table-wrap">
            <table className="mc-table">
              <thead>
                <tr>
                  <th>Room Name</th>
                  <th>Location / Floor</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((room) => (
                  <tr key={room.id}>
                    <td>
                      <div className="mc-cell-main">{room.name}</div>
                    </td>
                    <td>
                      <div className="mc-cell-sub">
                        {room.location || "Main Building"}
                      </div>
                    </td>
                    <td>
                      <StatusBadge value={room.active ? "ACTIVE" : "INACTIVE"} />
                    </td>
                    <td>
                      <div className="mc-actions">
                        <button
                          type="button"
                          className="mc-btn mc-btn-secondary mc-btn-sm"
                          onClick={() => openEdit(room)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className={`mc-btn mc-btn-sm ${
                            room.active ? "mc-btn-danger" : "mc-btn-success"
                          }`}
                          disabled={togglingId === room.id}
                          onClick={() => void toggleStatus(room)}
                        >
                          {togglingId === room.id
                            ? "Saving..."
                            : room.active
                              ? "Deactivate"
                              : "Activate"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <PaginationBar
            page={data.page}
            size={data.size}
            totalElements={data.totalElements}
            totalPages={data.totalPages}
            onPageChange={setPage}
          />
        </>
      )}

      <Modal
        open={modalOpen}
        title={editing ? "Edit Consultation Room" : "New Consultation Room"}
        subtitle="Only active rooms can be assigned to new physical sessions."
        onClose={() => setModalOpen(false)}
        footer={
          <>
            <button
              type="button"
              className="mc-btn mc-btn-ghost"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              form="mc-room-form"
              className="mc-btn mc-btn-primary"
              disabled={submitting}
            >
              {submitting ? "Saving..." : editing ? "Save Changes" : "Create Room"}
            </button>
          </>
        }
      >
        <form id="mc-room-form" className="mc-form" onSubmit={handleSubmit}>
          {formError && <AlertBanner tone="error" message={formError} />}
          <div className="mc-field">
            <label className="mc-label" htmlFor="room-name">
              Room Name<span className="mc-required">*</span>
            </label>
            <input
              id="room-name"
              className={`mc-input${fieldErrors.name ? " mc-input-error" : ""}`}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Room 204"
              maxLength={40}
            />
            {fieldErrors.name && (
              <span className="mc-field-error">{fieldErrors.name}</span>
            )}
          </div>

          <div className="mc-field">
            <label className="mc-label" htmlFor="room-location">
              Location / Wing
            </label>
            <input
              id="room-location"
              className={`mc-input${
                fieldErrors.location ? " mc-input-error" : ""
              }`}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., 2nd Floor, East Wing"
              maxLength={120}
            />
            {fieldErrors.location && (
              <span className="mc-field-error">{fieldErrors.location}</span>
            )}
          </div>
        </form>
      </Modal>
    </section>
  );
}


================================================================================
FILE: frontend/src/components/manager/SessionsTab.tsx
================================================================================

"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  AlertBanner,
  EmptyState,
  TableSkeleton
} from "@/components/portal/FeedbackStates";
import { Modal } from "@/components/portal/Modal";
import { PaginationBar } from "@/components/portal/PaginationBar";
import { StatusBadge } from "@/components/portal/StatusBadge";
import {
  addMinutesToTime,
  buildQuery,
  formatLkr,
  formatTime12h,
  PortalApiError,
  portalRequest,
  todayColomboIso,
  toTimeInput
} from "@/lib/portalClient";
import type {
  ChannelSession,
  DoctorProfile,
  PageResponse,
  Room,
  SessionStatus,
  SessionType,
  Specialisation
} from "@/types/portal";

interface SessionsTabProps {
  onChanged?: () => void;
}

export function SessionsTab({ onChanged }: SessionsTabProps) {
  const [data, setData] = useState<PageResponse<ChannelSession> | null>(null);
  const [doctors, setDoctors] = useState<DoctorProfile[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [specialisations, setSpecialisations] = useState<Specialisation[]>([]);

  const [search, setSearch] = useState("");
  const [querySearch, setQuerySearch] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [filterType, setFilterType] = useState<"" | SessionType>("");
  const [filterStatus, setFilterStatus] = useState<"" | SessionStatus>("");
  const [filterSpecId, setFilterSpecId] = useState("");
  const [page, setPage] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Create / Edit modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ChannelSession | null>(null);
  const [doctorId, setDoctorId] = useState("");
  const [sessionType, setSessionType] = useState<SessionType>("PHYSICAL");
  const [roomId, setRoomId] = useState("");
  const [sessionDate, setSessionDate] = useState(todayColomboIso());
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("11:30");
  const [maxPatients, setMaxPatients] = useState("20");
  const [minutesPerPatient, setMinutesPerPatient] = useState("10");
  const [fee, setFee] = useState("3500.00");
  const [initialStatus, setInitialStatus] = useState<SessionStatus>("OPEN");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Delay modal state
  const [delayTarget, setDelayTarget] = useState<ChannelSession | null>(null);
  const [delayMinutes, setDelayMinutes] = useState("15");
  const [delayError, setDelayError] = useState<string | null>(null);
  const [delaySubmitting, setDelaySubmitting] = useState(false);

  // Cancel modal state
  const [cancelTarget, setCancelTarget] = useState<ChannelSession | null>(null);
  const [cancelSubmitting, setCancelSubmitting] = useState(false);

  const [busyId, setBusyId] = useState<string | null>(null);

  const loadSessions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = buildQuery({
        search: querySearch,
        date: filterDate || undefined,
        sessionType: filterType || undefined,
        status: filterStatus || undefined,
        specialisationId: filterSpecId || undefined,
        page,
        size: 10
      });
      const res = await portalRequest<PageResponse<ChannelSession>>(
        `/manager/sessions${qs}`
      );
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load sessions");
    } finally {
      setLoading(false);
    }
  }, [querySearch, filterDate, filterType, filterStatus, filterSpecId, page]);

  const loadLookups = useCallback(async () => {
    try {
      const [docsPage, activeRooms, activeSpecs] = await Promise.all([
        portalRequest<PageResponse<DoctorProfile>>(
          "/manager/doctors?active=true&size=100"
        ),
        portalRequest<Room[]>("/manager/rooms/active"),
        portalRequest<Specialisation[]>("/manager/specialisations/active")
      ]);
      setDoctors(docsPage.items);
      setRooms(activeRooms);
      setSpecialisations(activeSpecs);
    } catch {
      // Surfacing on action if needed
    }
  }, []);

  useEffect(() => {
    void loadSessions();
  }, [loadSessions]);

  useEffect(() => {
    void loadLookups();
  }, [loadLookups]);

  async function openCreate() {
    await loadLookups();
    setEditing(null);
    const defaultDoctor = doctors[0];
    setDoctorId(defaultDoctor?.id ?? "");
    setSessionType("PHYSICAL");
    setRoomId(rooms[0]?.id ?? "");
    setSessionDate(todayColomboIso());
    setStartTime("09:00");
    setEndTime("11:30");
    setMaxPatients("20");
    setMinutesPerPatient("10");
    setFee(defaultDoctor ? String(defaultDoctor.consultationFee) : "3500.00");
    setInitialStatus("OPEN");
    setFieldErrors({});
    setFormError(null);
    setModalOpen(true);
  }

  async function openEdit(session: ChannelSession) {
    await loadLookups();
    setEditing(session);
    setDoctorId(session.doctorId);
    setSessionType(session.sessionType);
    setRoomId(session.roomId ?? "");
    setSessionDate(session.sessionDate);
    setStartTime(toTimeInput(session.startTime));
    setEndTime(toTimeInput(session.endTime));
    setMaxPatients(String(session.maxPatients));
    setMinutesPerPatient(String(session.minutesPerPatient));
    setFee(String(session.fee));
    setInitialStatus(session.status);
    setFieldErrors({});
    setFormError(null);
    setModalOpen(true);
  }

  function handleDoctorChange(nextDoctorId: string) {
    setDoctorId(nextDoctorId);
    if (!editing) {
      const picked = doctors.find((d) => d.id === nextDoctorId);
      if (picked) {
        setFee(String(picked.consultationFee));
      }
    }
  }

  async function handleSaveSession(e: FormEvent) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!doctorId) {
      nextErrors.doctorId = "Select a consultant doctor";
    }
    if (sessionType === "PHYSICAL" && !roomId) {
      nextErrors.roomId = "BR-01: Physical sessions require a consultation room";
    }
    if (!sessionDate) {
      nextErrors.sessionDate = "Session date is required";
    }
    if (!startTime) {
      nextErrors.startTime = "Start time is required";
    }
    if (!endTime) {
      nextErrors.endTime = "End time is required";
    } else if (startTime && startTime >= endTime) {
      nextErrors.endTime = "End time must be later than start time";
    }

    const parsedMax = Number(maxPatients);
    if (Number.isNaN(parsedMax) || parsedMax < 1 || parsedMax > 60) {
      nextErrors.maxPatients = "BR-01: Must be between 1 and 60 patients";
    }
    const parsedMin = Number(minutesPerPatient);
    if (Number.isNaN(parsedMin) || parsedMin < 5 || parsedMin > 30) {
      nextErrors.minutesPerPatient = "BR-01: Must be between 5 and 30 minutes";
    }
    const parsedFee = Number(fee);
    if (Number.isNaN(parsedFee) || parsedFee <= 0) {
      nextErrors.fee = "Enter a valid fee in LKR";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setFieldErrors({});
    setFormError(null);
    try {
      const basePayload = {
        doctorId,
        roomId: sessionType === "PHYSICAL" ? roomId : null,
        sessionDate,
        startTime,
        endTime,
        sessionType,
        maxPatients: parsedMax,
        minutesPerPatient: parsedMin,
        fee: parsedFee
      };

      if (editing) {
        await portalRequest<ChannelSession>(`/manager/sessions/${editing.id}`, {
          method: "PUT",
          body: JSON.stringify(basePayload)
        });
        setFeedback("Session updated and estimated times recalculated.");
      } else {
        await portalRequest<ChannelSession>("/manager/sessions", {
          method: "POST",
          body: JSON.stringify({ ...basePayload, status: initialStatus })
        });
        setFeedback("New channelling session scheduled with clash verification.");
      }

      setModalOpen(false);
      await loadSessions();
      onChanged?.();
    } catch (err) {
      if (err instanceof PortalApiError) {
        setFieldErrors(err.fields);
        setFormError(err.message);
      } else {
        setFormError("Unable to save session");
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleOpenStatus(session: ChannelSession) {
    const nextStatus: SessionStatus =
      session.status === "OPEN" ? "SCHEDULED" : "OPEN";
    setBusyId(session.id);
    setError(null);
    try {
      await portalRequest<ChannelSession>(
        `/manager/sessions/${session.id}/status`,
        {
          method: "PATCH",
          body: JSON.stringify({ status: nextStatus })
        }
      );
      setFeedback(`Session status updated to ${nextStatus}.`);
      await loadSessions();
      onChanged?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update session status"
      );
    } finally {
      setBusyId(null);
    }
  }

  async function handleConfirmDelay(e: FormEvent) {
    e.preventDefault();
    if (!delayTarget) {
      return;
    }
    const mins = Number(delayMinutes);
    if (Number.isNaN(mins) || mins < 0 || mins > 360) {
      setDelayError("Delay must be between 0 and 360 minutes");
      return;
    }

    setDelaySubmitting(true);
    setDelayError(null);
    try {
      await portalRequest<ChannelSession>(
        `/manager/sessions/${delayTarget.id}/delay`,
        {
          method: "PATCH",
          body: JSON.stringify({ delayMinutes: mins })
        }
      );
      setFeedback(
        `Session delayed by ${mins} min. All active appointment estimated times recalculated (BR-06).`
      );
      setDelayTarget(null);
      await loadSessions();
      onChanged?.();
    } catch (err) {
      setDelayError(
        err instanceof Error ? err.message : "Unable to update delay"
      );
    } finally {
      setDelaySubmitting(false);
    }
  }

  async function handleConfirmCancel() {
    if (!cancelTarget) {
      return;
    }
    setCancelSubmitting(true);
    setError(null);
    try {
      await portalRequest<ChannelSession>(
        `/manager/sessions/${cancelTarget.id}/cancel`,
        { method: "POST" }
      );
      setFeedback(
        `Session cancelled. All active bookings were cancelled and logged in audit_logs.`
      );
      setCancelTarget(null);
      await loadSessions();
      onChanged?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to cancel session"
      );
    } finally {
      setCancelSubmitting(false);
    }
  }

  const parsedDelayPreview = Math.max(0, Number(delayMinutes) || 0);

  return (
    <section className="mc-panel">
      <div className="mc-panel-header">
        <div>
          <h2 className="mc-panel-title">Channelling Sessions Schedule</h2>
          <p className="mc-panel-subtitle">
            Schedule physical and online clinics with automatic doctor/room clash prevention (BR-01, BR-02) and live delay recalculation (BR-06).
          </p>
        </div>
        <button
          type="button"
          className="mc-btn mc-btn-primary"
          onClick={() => void openCreate()}
        >
          + Schedule Session
        </button>
      </div>

      {feedback && (
        <AlertBanner
          tone="success"
          message={feedback}
          onDismiss={() => setFeedback(null)}
        />
      )}
      {error && (
        <AlertBanner
          tone="error"
          message={error}
          onDismiss={() => setError(null)}
        />
      )}

      <form
        className="mc-toolbar"
        onSubmit={(e) => {
          e.preventDefault();
          setPage(0);
          setQuerySearch(search.trim());
        }}
      >
        <input
          type="search"
          className="mc-input mc-search-input"
          placeholder="Search doctor, department, or room..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="date"
          className="mc-input"
          value={filterDate}
          onChange={(e) => {
            setFilterDate(e.target.value);
            setPage(0);
          }}
        />
        <select
          className="mc-select"
          value={filterSpecId}
          onChange={(e) => {
            setFilterSpecId(e.target.value);
            setPage(0);
          }}
        >
          <option value="">All Departments</option>
          {specialisations.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <select
          className="mc-select"
          value={filterType}
          onChange={(e) => {
            setFilterType(e.target.value as "" | SessionType);
            setPage(0);
          }}
        >
          <option value="">All Types</option>
          <option value="PHYSICAL">Physical</option>
          <option value="ONLINE">Online</option>
        </select>
        <select
          className="mc-select"
          value={filterStatus}
          onChange={(e) => {
            setFilterStatus(e.target.value as "" | SessionStatus);
            setPage(0);
          }}
        >
          <option value="">All Statuses</option>
          <option value="SCHEDULED">Scheduled</option>
          <option value="OPEN">Open</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
        <button type="submit" className="mc-btn mc-btn-secondary">
          Filter
        </button>
        {(querySearch ||
          filterDate ||
          filterType ||
          filterStatus ||
          filterSpecId) && (
          <button
            type="button"
            className="mc-btn mc-btn-ghost"
            onClick={() => {
              setSearch("");
              setQuerySearch("");
              setFilterDate("");
              setFilterType("");
              setFilterStatus("");
              setFilterSpecId("");
              setPage(0);
            }}
          >
            Clear
          </button>
        )}
      </form>

      {loading ? (
        <TableSkeleton rows={5} />
      ) : !data || data.items.length === 0 ? (
        <EmptyState
          title="No channelling sessions found"
          description="Schedule a physical or online session for an active consultant."
          action={
            <button
              type="button"
              className="mc-btn mc-btn-primary"
              onClick={() => void openCreate()}
            >
              + Schedule Session
            </button>
          }
        />
      ) : (
        <>
          <div className="mc-table-wrap">
            <table className="mc-table">
              <thead>
                <tr>
                  <th>Doctor &amp; Dept</th>
                  <th>Schedule (Colombo)</th>
                  <th>Type &amp; Room</th>
                  <th>Capacity &amp; Fee</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((session) => {
                  const canEdit =
                    session.status === "SCHEDULED" || session.status === "OPEN";
                  const canDelayOrCancel =
                    session.status !== "COMPLETED" &&
                    session.status !== "CANCELLED";

                  return (
                    <tr key={session.id}>
                      <td>
                        <div className="mc-cell-main">{session.doctorName}</div>
                        <div className="mc-cell-sub">
                          {session.specialisationName} · {session.doctorSlmcNumber}
                        </div>
                      </td>
                      <td>
                        <div className="mc-cell-main">{session.sessionDate}</div>
                        <div className="mc-cell-sub">
                          {formatTime12h(session.startTime)} –{" "}
                          {formatTime12h(session.endTime)}
                        </div>
                        {session.delayMinutes > 0 && (
                          <div style={{ marginTop: 4 }}>
                            <StatusBadge
                              value="DELAYED"
                              label={`Delayed +${session.delayMinutes}m`}
                            />
                          </div>
                        )}
                      </td>
                      <td>
                        <StatusBadge value={session.sessionType} />
                        <div className="mc-cell-sub">
                          {session.sessionType === "PHYSICAL"
                            ? `${session.roomName ?? "Room"}${
                                session.roomLocation
                                  ? ` (${session.roomLocation})`
                                  : ""
                              }`
                            : "Secure Online Room"}
                        </div>
                      </td>
                      <td>
                        <div className="mc-cell-main">
                          {session.numbersLeft} left / {session.maxPatients}
                        </div>
                        <div className="mc-cell-sub">
                          {formatLkr(session.fee)} · {session.minutesPerPatient}m/pt
                        </div>
                      </td>
                      <td>
                        <StatusBadge value={session.status} />
                        {session.nowServing !== null && (
                          <div className="mc-cell-sub">
                            Now serving #{session.nowServing}
                          </div>
                        )}
                      </td>
                      <td>
                        <div className="mc-actions">
                          {canEdit && (
                            <>
                              <button
                                type="button"
                                className="mc-btn mc-btn-secondary mc-btn-sm"
                                onClick={() => void openEdit(session)}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="mc-btn mc-btn-ghost mc-btn-sm"
                                disabled={busyId === session.id}
                                onClick={() => void toggleOpenStatus(session)}
                              >
                                {session.status === "OPEN"
                                  ? "Set Scheduled"
                                  : "Open"}
                              </button>
                            </>
                          )}
                          {canDelayOrCancel && (
                            <>
                              <button
                                type="button"
                                className="mc-btn mc-btn-warning mc-btn-sm"
                                onClick={() => {
                                  setDelayTarget(session);
                                  setDelayMinutes(
                                    String(
                                      session.delayMinutes > 0
                                        ? session.delayMinutes
                                        : 15
                                    )
                                  );
                                  setDelayError(null);
                                }}
                              >
                                Delay
                              </button>
                              <button
                                type="button"
                                className="mc-btn mc-btn-danger mc-btn-sm"
                                onClick={() => setCancelTarget(session)}
                              >
                                Cancel
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <PaginationBar
            page={data.page}
            size={data.size}
            totalElements={data.totalElements}
            totalPages={data.totalPages}
            onPageChange={setPage}
          />
        </>
      )}

      {/* Create / Edit Session Modal */}
      <Modal
        open={modalOpen}
        title={editing ? "Edit Channelling Session" : "Schedule New Session"}
        subtitle="Doctor and room time overlaps are blocked automatically on the server (BR-02)."
        onClose={() => setModalOpen(false)}
        footer={
          <>
            <button
              type="button"
              className="mc-btn mc-btn-ghost"
              onClick={() => setModalOpen(false)}
            >
              Close
            </button>
            <button
              type="submit"
              form="mc-session-form"
              className="mc-btn mc-btn-primary"
              disabled={submitting}
            >
              {submitting
                ? "Checking Clashes..."
                : editing
                  ? "Save Session"
                  : "Schedule Session"}
            </button>
          </>
        }
      >
        <form
          id="mc-session-form"
          className="mc-form"
          onSubmit={handleSaveSession}
        >
          {formError && <AlertBanner tone="error" message={formError} />}

          <div className="mc-field">
            <label className="mc-label" htmlFor="sess-doctor">
              Consultant Doctor<span className="mc-required">*</span>
            </label>
            <select
              id="sess-doctor"
              className={`mc-select${
                fieldErrors.doctorId ? " mc-input-error" : ""
              }`}
              value={doctorId}
              onChange={(e) => handleDoctorChange(e.target.value)}
            >
              <option value="">-- Select Doctor --</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.fullName} — {d.specialisationName} ({d.slmcNumber})
                </option>
              ))}
            </select>
            {fieldErrors.doctorId && (
              <span className="mc-field-error">{fieldErrors.doctorId}</span>
            )}
          </div>

          <div className="mc-form-row">
            <div className="mc-field">
              <label className="mc-label" htmlFor="sess-type">
                Session Type<span className="mc-required">*</span>
              </label>
              <select
                id="sess-type"
                className="mc-select"
                value={sessionType}
                onChange={(e) => {
                  const next = e.target.value as SessionType;
                  setSessionType(next);
                  if (next === "ONLINE") {
                    setRoomId("");
                  }
                }}
              >
                <option value="PHYSICAL">Physical (Hospital Room)</option>
                <option value="ONLINE">Online (Secure Chat Room)</option>
              </select>
            </div>

            {sessionType === "PHYSICAL" ? (
              <div className="mc-field">
                <label className="mc-label" htmlFor="sess-room">
                  Consultation Room<span className="mc-required">*</span>
                </label>
                <select
                  id="sess-room"
                  className={`mc-select${
                    fieldErrors.roomId ? " mc-input-error" : ""
                  }`}
                  value={roomId}
                  onChange={(e) => setRoomId(e.target.value)}
                >
                  <option value="">-- Select Active Room --</option>
                  {rooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                      {r.location ? ` (${r.location})` : ""}
                    </option>
                  ))}
                </select>
                {fieldErrors.roomId && (
                  <span className="mc-field-error">{fieldErrors.roomId}</span>
                )}
              </div>
            ) : (
              <div className="mc-field">
                <label className="mc-label">Room Allocation (BR-01)</label>
                <input
                  className="mc-input"
                  value="No physical room needed for ONLINE"
                  disabled
                />
              </div>
            )}
          </div>

          <div className="mc-form-row">
            <div className="mc-field">
              <label className="mc-label" htmlFor="sess-date">
                Session Date<span className="mc-required">*</span>
              </label>
              <input
                id="sess-date"
                type="date"
                min={todayColomboIso()}
                className={`mc-input${
                  fieldErrors.sessionDate ? " mc-input-error" : ""
                }`}
                value={sessionDate}
                onChange={(e) => setSessionDate(e.target.value)}
              />
              {fieldErrors.sessionDate && (
                <span className="mc-field-error">{fieldErrors.sessionDate}</span>
              )}
            </div>

            {!editing ? (
              <div className="mc-field">
                <label className="mc-label" htmlFor="sess-status">
                  Initial Status
                </label>
                <select
                  id="sess-status"
                  className="mc-select"
                  value={initialStatus}
                  onChange={(e) =>
                    setInitialStatus(e.target.value as SessionStatus)
                  }
                >
                  <option value="OPEN">OPEN (Bookable Immediately)</option>
                  <option value="SCHEDULED">SCHEDULED (Draft / Upcoming)</option>
                </select>
              </div>
            ) : (
              <div className="mc-field">
                <label className="mc-label">Current Status</label>
                <input className="mc-input" value={editing.status} disabled />
              </div>
            )}
          </div>

          <div className="mc-form-row">
            <div className="mc-field">
              <label className="mc-label" htmlFor="sess-start">
                Start Time<span className="mc-required">*</span>
              </label>
              <input
                id="sess-start"
                type="time"
                className={`mc-input${
                  fieldErrors.startTime ? " mc-input-error" : ""
                }`}
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
              />
              {fieldErrors.startTime && (
                <span className="mc-field-error">{fieldErrors.startTime}</span>
              )}
            </div>

            <div className="mc-field">
              <label className="mc-label" htmlFor="sess-end">
                End Time<span className="mc-required">*</span>
              </label>
              <input
                id="sess-end"
                type="time"
                className={`mc-input${
                  fieldErrors.endTime ? " mc-input-error" : ""
                }`}
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
              />
              {fieldErrors.endTime && (
                <span className="mc-field-error">{fieldErrors.endTime}</span>
              )}
            </div>
          </div>

          <div className="mc-form-row">
            <div className="mc-field">
              <label className="mc-label" htmlFor="sess-max">
                Max Patients (1–60)<span className="mc-required">*</span>
              </label>
              <input
                id="sess-max"
                type="number"
                min={1}
                max={60}
                className={`mc-input${
                  fieldErrors.maxPatients ? " mc-input-error" : ""
                }`}
                value={maxPatients}
                onChange={(e) => setMaxPatients(e.target.value)}
              />
              {fieldErrors.maxPatients && (
                <span className="mc-field-error">
                  {fieldErrors.maxPatients}
                </span>
              )}
            </div>

            <div className="mc-field">
              <label className="mc-label" htmlFor="sess-mins">
                Minutes / Patient (5–30)<span className="mc-required">*</span>
              </label>
              <input
                id="sess-mins"
                type="number"
                min={5}
                max={30}
                className={`mc-input${
                  fieldErrors.minutesPerPatient ? " mc-input-error" : ""
                }`}
                value={minutesPerPatient}
                onChange={(e) => setMinutesPerPatient(e.target.value)}
              />
              {fieldErrors.minutesPerPatient && (
                <span className="mc-field-error">
                  {fieldErrors.minutesPerPatient}
                </span>
              )}
            </div>
          </div>

          <div className="mc-field">
            <label className="mc-label" htmlFor="sess-fee">
              Session Fee (LKR)<span className="mc-required">*</span>
            </label>
            <input
              id="sess-fee"
              type="number"
              step="0.01"
              min="0.01"
              className={`mc-input${fieldErrors.fee ? " mc-input-error" : ""}`}
              value={fee}
              onChange={(e) => setFee(e.target.value)}
            />
            {fieldErrors.fee && (
              <span className="mc-field-error">{fieldErrors.fee}</span>
            )}
          </div>
        </form>
      </Modal>

      {/* Delay Session Modal with BR-06 Live Recalculation Preview */}
      <Modal
        open={delayTarget !== null}
        title="Delay Session (BR-06)"
        subtitle={
          delayTarget
            ? `${delayTarget.doctorName} · ${delayTarget.sessionDate} (${formatTime12h(delayTarget.startTime)})`
            : undefined
        }
        onClose={() => setDelayTarget(null)}
        footer={
          <>
            <button
              type="button"
              className="mc-btn mc-btn-ghost"
              onClick={() => setDelayTarget(null)}
            >
              Cancel
            </button>
            <button
              type="submit"
              form="mc-delay-form"
              className="mc-btn mc-btn-primary"
              disabled={delaySubmitting}
            >
              {delaySubmitting ? "Updating..." : "Apply Delay & Recalculate"}
            </button>
          </>
        }
      >
        {delayTarget && (
          <form
            id="mc-delay-form"
            className="mc-form"
            onSubmit={handleConfirmDelay}
          >
            {delayError && <AlertBanner tone="error" message={delayError} />}
            <div className="mc-field">
              <label className="mc-label" htmlFor="delay-mins">
                Delay in Minutes (0–360)<span className="mc-required">*</span>
              </label>
              <input
                id="delay-mins"
                type="number"
                min={0}
                max={360}
                className="mc-input"
                value={delayMinutes}
                onChange={(e) => setDelayMinutes(e.target.value)}
              />
              <span className="mc-field-hint">
                Formula: Start Time + (Appointment # − 1) × {delayTarget.minutesPerPatient}m + Delay
              </span>
            </div>

            <div className="mc-banner mc-banner-info" style={{ marginBottom: 0 }}>
              <div>
                <strong>Estimated Time Preview:</strong>
                <div style={{ marginTop: 6, fontSize: "0.85rem" }}>
                  Appt #1 →{" "}
                  <strong>
                    {addMinutesToTime(delayTarget.startTime, parsedDelayPreview)}
                  </strong>{" "}
                  | Appt #5 →{" "}
                  <strong>
                    {addMinutesToTime(
                      delayTarget.startTime,
                      4 * delayTarget.minutesPerPatient + parsedDelayPreview
                    )}
                  </strong>{" "}
                  | Appt #10 →{" "}
                  <strong>
                    {addMinutesToTime(
                      delayTarget.startTime,
                      9 * delayTarget.minutesPerPatient + parsedDelayPreview
                    )}
                  </strong>
                </div>
              </div>
            </div>
          </form>
        )}
      </Modal>

      {/* Cancel Session Confirmation Modal */}
      <Modal
        open={cancelTarget !== null}
        title="Cancel Channelling Session?"
        subtitle="This action cannot be undone and is permanently recorded in the audit log."
        onClose={() => setCancelTarget(null)}
        footer={
          <>
            <button
              type="button"
              className="mc-btn mc-btn-ghost"
              onClick={() => setCancelTarget(null)}
            >
              Keep Session
            </button>
            <button
              type="button"
              className="mc-btn mc-btn-danger-solid"
              disabled={cancelSubmitting}
              onClick={() => void handleConfirmCancel()}
            >
              {cancelSubmitting
                ? "Cancelling..."
                : "Yes, Cancel Session & Bookings"}
            </button>
          </>
        }
      >
        {cancelTarget && (
          <div className="mc-form">
            <AlertBanner
              tone="error"
              message={`Cancelling ${cancelTarget.doctorName}'s session on ${cancelTarget.sessionDate} will automatically cancel ${cancelTarget.bookedCount} active patient booking(s) while keeping records in history (BR-07 / BR-11).`}
            />
          </div>
        )}
      </Modal>
    </section>
  );
}


================================================================================
FILE: frontend/src/components/manager/SpecialisationsTab.tsx
================================================================================

"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  AlertBanner,
  EmptyState,
  TableSkeleton
} from "@/components/portal/FeedbackStates";
import { Modal } from "@/components/portal/Modal";
import { PaginationBar } from "@/components/portal/PaginationBar";
import { StatusBadge } from "@/components/portal/StatusBadge";
import {
  buildQuery,
  PortalApiError,
  portalRequest
} from "@/lib/portalClient";
import type { PageResponse, Specialisation } from "@/types/portal";

interface SpecialisationsTabProps {
  onChanged?: () => void;
}

export function SpecialisationsTab({ onChanged }: SpecialisationsTabProps) {
  const [data, setData] = useState<PageResponse<Specialisation> | null>(null);
  const [search, setSearch] = useState("");
  const [querySearch, setQuerySearch] = useState("");
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Specialisation | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = buildQuery({ search: querySearch, page, size: 10 });
      const res = await portalRequest<PageResponse<Specialisation>>(
        `/manager/specialisations${qs}`
      );
      setData(res);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load specialisations"
      );
    } finally {
      setLoading(false);
    }
  }, [querySearch, page]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  function openCreate() {
    setEditing(null);
    setName("");
    setDescription("");
    setFieldErrors({});
    setFormError(null);
    setModalOpen(true);
  }

  function openEdit(item: Specialisation) {
    setEditing(item);
    setName(item.name);
    setDescription(item.description ?? "");
    setFieldErrors({});
    setFormError(null);
    setModalOpen(true);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) {
      nextErrors.name = "Specialisation name is required";
    } else if (name.trim().length > 80) {
      nextErrors.name = "Specialisation name must be at most 80 characters";
    }
    if (description.trim().length > 1000) {
      nextErrors.description = "Description must be at most 1000 characters";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setFieldErrors({});
    setFormError(null);
    try {
      const payload = {
        name: name.trim(),
        description: description.trim() || null
      };
      if (editing) {
        await portalRequest<Specialisation>(
          `/manager/specialisations/${editing.id}`,
          { method: "PUT", body: JSON.stringify(payload) }
        );
        setFeedback(`Updated "${payload.name}" and refreshed public catalog cache.`);
      } else {
        await portalRequest<Specialisation>("/manager/specialisations", {
          method: "POST",
          body: JSON.stringify(payload)
        });
        setFeedback(`Created "${payload.name}" and refreshed public catalog cache.`);
      }
      setModalOpen(false);
      await loadData();
      onChanged?.();
    } catch (err) {
      if (err instanceof PortalApiError) {
        setFieldErrors(err.fields);
        setFormError(err.message);
      } else {
        setFormError("Unable to save specialisation");
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleStatus(item: Specialisation) {
    setTogglingId(item.id);
    setError(null);
    try {
      await portalRequest<Specialisation>(
        `/manager/specialisations/${item.id}/status`,
        {
          method: "PATCH",
          body: JSON.stringify({ active: !item.active })
        }
      );
      setFeedback(
        `${item.name} is now ${!item.active ? "Active" : "Inactive"} (history preserved).`
      );
      await loadData();
      onChanged?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to update specialisation status"
      );
    } finally {
      setTogglingId(null);
    }
  }

  return (
    <section className="mc-panel">
      <div className="mc-panel-header">
        <div>
          <h2 className="mc-panel-title">Medical Specialisations</h2>
          <p className="mc-panel-subtitle">
            Manage clinical departments shown in public search. Changes automatically evict the public cache.
          </p>
        </div>
        <button
          type="button"
          className="mc-btn mc-btn-primary"
          onClick={openCreate}
        >
          + Add Specialisation
        </button>
      </div>

      {feedback && (
        <AlertBanner
          tone="success"
          message={feedback}
          onDismiss={() => setFeedback(null)}
        />
      )}
      {error && (
        <AlertBanner
          tone="error"
          message={error}
          onDismiss={() => setError(null)}
        />
      )}

      <form
        className="mc-toolbar"
        onSubmit={(e) => {
          e.preventDefault();
          setPage(0);
          setQuerySearch(search.trim());
        }}
      >
        <input
          type="search"
          className="mc-input mc-search-input"
          placeholder="Search specialisations (e.g., Cardiology, Paediatrics)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className="mc-btn mc-btn-secondary">
          Search
        </button>
        {querySearch && (
          <button
            type="button"
            className="mc-btn mc-btn-ghost"
            onClick={() => {
              setSearch("");
              setQuerySearch("");
              setPage(0);
            }}
          >
            Reset
          </button>
        )}
      </form>

      {loading ? (
        <TableSkeleton rows={5} />
      ) : !data || data.items.length === 0 ? (
        <EmptyState
          title="No specialisations found"
          description="Add your hospital's clinical departments so doctors and sessions can be organised cleanly."
          action={
            <button
              type="button"
              className="mc-btn mc-btn-primary"
              onClick={openCreate}
            >
              + Add First Specialisation
            </button>
          }
        />
      ) : (
        <>
          <div className="mc-table-wrap">
            <table className="mc-table">
              <thead>
                <tr>
                  <th>Specialisation</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="mc-cell-main">{item.name}</div>
                    </td>
                    <td>
                      <div className="mc-cell-sub">
                        {item.description || "No description provided"}
                      </div>
                    </td>
                    <td>
                      <StatusBadge value={item.active ? "ACTIVE" : "INACTIVE"} />
                    </td>
                    <td>
                      <div className="mc-actions">
                        <button
                          type="button"
                          className="mc-btn mc-btn-secondary mc-btn-sm"
                          onClick={() => openEdit(item)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className={`mc-btn mc-btn-sm ${
                            item.active ? "mc-btn-danger" : "mc-btn-success"
                          }`}
                          disabled={togglingId === item.id}
                          onClick={() => void toggleStatus(item)}
                        >
                          {togglingId === item.id
                            ? "Saving..."
                            : item.active
                              ? "Deactivate"
                              : "Activate"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <PaginationBar
            page={data.page}
            size={data.size}
            totalElements={data.totalElements}
            totalPages={data.totalPages}
            onPageChange={setPage}
          />
        </>
      )}

      <Modal
        open={modalOpen}
        title={editing ? "Edit Specialisation" : "New Specialisation"}
        subtitle="Specialisation names must be unique across the hospital."
        onClose={() => setModalOpen(false)}
        footer={
          <>
            <button
              type="button"
              className="mc-btn mc-btn-ghost"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              form="mc-spec-form"
              className="mc-btn mc-btn-primary"
              disabled={submitting}
            >
              {submitting ? "Saving..." : editing ? "Save Changes" : "Create"}
            </button>
          </>
        }
      >
        <form id="mc-spec-form" className="mc-form" onSubmit={handleSubmit}>
          {formError && <AlertBanner tone="error" message={formError} />}
          <div className="mc-field">
            <label className="mc-label" htmlFor="spec-name">
              Specialisation Name<span className="mc-required">*</span>
            </label>
            <input
              id="spec-name"
              className={`mc-input${fieldErrors.name ? " mc-input-error" : ""}`}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Cardiology"
              maxLength={80}
            />
            {fieldErrors.name && (
              <span className="mc-field-error">{fieldErrors.name}</span>
            )}
          </div>

          <div className="mc-field">
            <label className="mc-label" htmlFor="spec-desc">
              Description
            </label>
            <textarea
              id="spec-desc"
              className={`mc-textarea${
                fieldErrors.description ? " mc-input-error" : ""
              }`}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief overview of treatments and clinics in this department"
              maxLength={1000}
            />
            {fieldErrors.description && (
              <span className="mc-field-error">{fieldErrors.description}</span>
            )}
          </div>
        </form>
      </Modal>
    </section>
  );
}


================================================================================
FILE: frontend/src/components/NoticeBanner.tsx
================================================================================


"use client";

import { useEffect, useState } from "react";
import { portalRequest } from "@/lib/portalClient";

interface Notice {
  id: string;
  title: string;
  body: string;
  publishedAt: string;
}

export default function NoticeBanner() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadNotices() {
      try {
        const data = await portalRequest<Notice[]>("/public/notices");
        setNotices(data);
      } catch (err) {
        console.error("Failed to load notices:", err);
        setError("Unable to load hospital announcements.");
      } finally {
        setLoading(false);
      }
    }

    loadNotices();
  }, []);

  if (loading) {
    return (
      <section style={styles.container}>
        <p>Loading hospital announcements...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section style={styles.container}>
        <p>{error}</p>
      </section>
    );
  }

  if (notices.length === 0) {
    return null;
  }

  return (
    <section style={styles.container}>
      <h2 style={styles.heading}>📢 Hospital Announcements</h2>

      <div style={styles.noticeList}>
        {notices.map((notice) => (
          <article key={notice.id} style={styles.notice}>
            <h3 style={styles.title}>{notice.title}</h3>

            <p style={styles.body}>{notice.body}</p>

            <small style={styles.date}>
              Published:{" "}
              {new Date(notice.publishedAt).toLocaleDateString("en-LK")}
            </small>
          </article>
        ))}
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    width: "100%",
    maxWidth: "1100px",
    margin: "30px auto",
    padding: "20px",
    boxSizing: "border-box",
  },
  heading: {
    fontSize: "26px",
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: "20px",
  },
  noticeList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "16px",
  },
  notice: {
    backgroundColor: "#eff6ff",
    borderLeft: "5px solid #0284c7",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.06)",
  },
  title: {
    color: "#075985",
    fontSize: "18px",
    marginTop: 0,
    marginBottom: "10px",
  },
  body: {
    color: "#334155",
    lineHeight: 1.6,
    whiteSpace: "pre-wrap",
  },
  date: {
    color: "#64748b",
    display: "block",
    marginTop: "12px",
  },
};


================================================================================
FILE: frontend/src/components/portal/FeedbackStates.tsx
================================================================================

"use client";

import type { ReactNode } from "react";

export function AlertBanner({
  tone,
  message,
  onDismiss
}: {
  tone: "error" | "success" | "info";
  message: string;
  onDismiss?: () => void;
}) {
  return (
    <div className={`mc-banner mc-banner-${tone}`} role="status">
      <span>{message}</span>
      {onDismiss && (
        <button
          type="button"
          className="mc-btn mc-btn-ghost mc-btn-sm"
          onClick={onDismiss}
        >
          Dismiss
        </button>
      )}
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="mc-skeleton-list" aria-busy="true" aria-label="Loading data">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="mc-skeleton-row" />
      ))}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mc-empty">
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  );
}


================================================================================
FILE: frontend/src/components/portal/Modal.tsx
================================================================================

"use client";

import { useEffect, type ReactNode } from "react";

interface ModalProps {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

export function Modal({
  open,
  title,
  subtitle,
  onClose,
  children,
  footer
}: ModalProps) {
  useEffect(() => {
    if (!open) {
      return;
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="mc-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mc-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="mc-modal">
        <div className="mc-modal-header">
          <div>
            <h2 id="mc-modal-title">{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button
            type="button"
            className="mc-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>
        <div className="mc-modal-body">{children}</div>
        {footer && <div className="mc-modal-footer">{footer}</div>}
      </div>
    </div>
  );
}


================================================================================
FILE: frontend/src/components/portal/PaginationBar.tsx
================================================================================

"use client";

interface PaginationBarProps {
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
}

export function PaginationBar({
  page,
  size,
  totalElements,
  totalPages,
  onPageChange
}: PaginationBarProps) {
  if (totalElements === 0) {
    return null;
  }

  const start = page * size + 1;
  const end = Math.min((page + 1) * size, totalElements);

  return (
    <div className="mc-pagination">
      <span>
        Showing <strong>{start}</strong>–<strong>{end}</strong> of{" "}
        <strong>{totalElements}</strong> records
      </span>
      <div className="mc-pagination-controls">
        <button
          type="button"
          className="mc-btn mc-btn-ghost mc-btn-sm"
          disabled={page <= 0}
          onClick={() => onPageChange(page - 1)}
        >
          ← Previous
        </button>
        <span>
          Page <strong>{page + 1}</strong> of <strong>{Math.max(totalPages, 1)}</strong>
        </span>
        <button
          type="button"
          className="mc-btn mc-btn-ghost mc-btn-sm"
          disabled={page + 1 >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next →
        </button>
      </div>
    </div>
  );
}


================================================================================
FILE: frontend/src/components/portal/StatusBadge.tsx
================================================================================

"use client";

interface StatusBadgeProps {
  value: string;
  label?: string;
}

const TONE_MAP: Record<string, { tone: string; pulse?: boolean }> = {
  ACTIVE: { tone: "emerald" },
  OPEN: { tone: "emerald" },
  COMPLETED: { tone: "emerald" },
  PAID: { tone: "emerald" },

  SCHEDULED: { tone: "sky" },
  BOOKED: { tone: "sky" },
  ONLINE: { tone: "sky" },

  IN_PROGRESS: { tone: "indigo", pulse: true },
  IN_CONSULTATION: { tone: "indigo", pulse: true },
  PHYSICAL: { tone: "indigo" },

  ARRIVED: { tone: "amber" },
  DELAYED: { tone: "amber" },
  PENDING: { tone: "amber" },

  CANCELLED: { tone: "rose" },
  NO_SHOW: { tone: "rose" },
  INACTIVE: { tone: "slate" }
};

export function StatusBadge({ value, label }: StatusBadgeProps) {
  const key = value.toUpperCase();
  const config = TONE_MAP[key] ?? { tone: "slate" };
  const display = label ?? key.replaceAll("_", " ");

  return (
    <span
      className={`mc-badge mc-badge-${config.tone}${
        config.pulse ? " mc-badge-pulse" : ""
      }`}
    >
      <span className="mc-badge-dot" aria-hidden="true" />
      {display}
    </span>
  );
}


================================================================================
FILE: frontend/src/components/PublicDoctorSearch.tsx
================================================================================


"use client";

import { useEffect, useState } from "react";
import { buildQuery, portalRequest } from "@/lib/portalClient";

interface Doctor {
  id: string;
  fullName: string;
  specialisation: string;
  specialisationId: string;
  qualifications: string;
  consultationFee: number;
  bio: string;
}

interface Specialisation {
  id: string;
  name: string;
  description: string;
}

interface Session {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorQualifications: string;
  specialisationId: string;
  specialisationName: string;
  roomName: string;
  roomLocation: string;
  sessionDate: string;
  startTime: string;
  endTime: string;
  sessionType: "PHYSICAL" | "ONLINE";
  maxPatients: number;
  minutesPerPatient: number;
  fee: number;
  delayMinutes: number;
  status: string;
  nowServing: number | null;
  numbersLeft: number;
}

interface BookingResponse {
  id: string;
  bookingReference: string;
  appointmentNumber: number;
  doctorName: string;
  specialisationName: string;
  sessionDate: string;
  startTime: string;
  estimatedTime: string;
  sessionType: "PHYSICAL" | "ONLINE";
  fee: number;
  appointmentStatus: string;
  paymentStatus: string;
}

export default function PublicDoctorSearch() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [specialisations, setSpecialisations] = useState<Specialisation[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);

  const [doctorName, setDoctorName] = useState("");
  const [specialisationId, setSpecialisationId] = useState("");
  const [date, setDate] = useState("");
  const [sessionType, setSessionType] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  // Appointment booking states
  const [bookingSessionId, setBookingSessionId] = useState<string | null>(null);

  const [reasons, setReasons] = useState<Record<string, string>>({});

  const [bookingResults, setBookingResults] = useState<
    Record<string, BookingResponse>
  >({});

  const [bookingErrors, setBookingErrors] = useState<
    Record<string, string>
  >({});

  // Load doctors and specialisations when the page opens.
  useEffect(() => {
    async function loadInitialData() {
      setLoading(true);
      setError("");

      try {
        const [doctorData, specialisationData] = await Promise.all([
          portalRequest<Doctor[]>("/public/doctors"),
          portalRequest<Specialisation[]>("/public/specialisations"),
        ]);

        setDoctors(doctorData);
        setSpecialisations(specialisationData);
      } catch (err) {
        console.error("Initial loading error:", err);
        setError("Unable to load doctors. Please check the backend.");
      } finally {
        setLoading(false);
      }
    }

    loadInitialData();
  }, []);

  // Search doctors and available sessions.
  async function handleSearch(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setSearched(true);

    try {
      const doctorQuery = buildQuery({
        name: doctorName.trim(),
        specialisationId,
      });

      const sessionQuery = buildQuery({
        doctorName: doctorName.trim(),
        specialisationId,
        date,
        sessionType,
      });

      const [doctorData, sessionData] = await Promise.all([
        portalRequest<Doctor[]>(`/public/doctors${doctorQuery}`),
        portalRequest<Session[]>(`/public/sessions${sessionQuery}`),
      ]);

      setDoctors(doctorData);
      setSessions(sessionData);
    } catch (err) {
      console.error("Search error:", err);
      setError("Search failed. Please try again.");

      setDoctors([]);
      setSessions([]);
    } finally {
      setLoading(false);
    }
  }

  // Book an appointment.
  async function handleBookAppointment(session: Session) {
    const reason = reasons[session.id]?.trim();

    if (!reason) {
      setBookingErrors((prev) => ({
        ...prev,
        [session.id]: "Please enter a reason for your visit.",
      }));
      return;
    }

    if (reason.length > 1000) {
      setBookingErrors((prev) => ({
        ...prev,
        [session.id]: "Reason must not exceed 1000 characters.",
      }));
      return;
    }

    setBookingSessionId(session.id);

    setBookingErrors((prev) => ({
      ...prev,
      [session.id]: "",
    }));

    try {
      const result = await portalRequest<BookingResponse>(
        "/patient/appointments/book",
        {
          method: "POST",
          body: JSON.stringify({
            sessionId: session.id,
            reasonForVisit: reason,
          }),
        }
      );

      setBookingResults((prev) => ({
        ...prev,
        [session.id]: result,
      }));

      // Refresh available session information.
      const sessionQuery = buildQuery({
        doctorName: doctorName.trim(),
        specialisationId,
        date,
        sessionType,
      });

      const updatedSessions = await portalRequest<Session[]>(
        `/public/sessions${sessionQuery}`
      );

      setSessions(updatedSessions);
    } catch (err) {
      console.error("Appointment booking error:", err);

      setBookingErrors((prev) => ({
        ...prev,
        [session.id]:
          err instanceof Error
            ? err.message
            : "Unable to book appointment. Please try again.",
      }));
    } finally {
      setBookingSessionId(null);
    }
  }

  // Clear all search filters.
  function clearFilters() {
    setDoctorName("");
    setSpecialisationId("");
    setDate("");
    setSessionType("");
    setSessions([]);
    setSearched(false);
    setError("");
    setBookingResults({});
    setBookingErrors({});
    setReasons({});
  }

  // Select a doctor and prepare a new search.
  function selectDoctor(name: string) {
    setDoctorName(name);
    setSearched(false);
    setSessions([]);

    setBookingResults({});
    setBookingErrors({});
    setReasons({});

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <main>
      <section className="hero">
        <h1>Find Your Doctor</h1>

        <p className="muted">
          Search for qualified doctors and find the right
          appointment for your healthcare needs.
        </p>

        <form onSubmit={handleSearch} style={{ maxWidth: "100%" }}>
          <label>
            Doctor name

            <input
              type="text"
              placeholder="Enter doctor name"
              value={doctorName}
              onChange={(event) => setDoctorName(event.target.value)}
            />
          </label>

          <label>
            Medical specialisation

            <select
              value={specialisationId}
              onChange={(event) =>
                setSpecialisationId(event.target.value)
              }
            >
              <option value="">All specialisations</option>

              {specialisations.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Appointment date

            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </label>

          <label>
            Session type

            <select
              value={sessionType}
              onChange={(event) =>
                setSessionType(event.target.value)
              }
            >
              <option value="">All session types</option>
              <option value="PHYSICAL">Physical</option>
              <option value="ONLINE">Online</option>
            </select>
          </label>

          <div
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
              marginTop: 12,
            }}
          >
            <button type="submit" disabled={loading}>
              {loading ? "Searching..." : "Search Doctors"}
            </button>

            <button
              type="button"
              onClick={clearFilters}
              disabled={loading}
              style={{ background: "#64748b" }}
            >
              Clear Filters
            </button>
          </div>
        </form>
      </section>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {/* Doctor results */}
      <section style={{ marginTop: 28 }}>
        <h2>Available Doctors</h2>

        {loading && (
          <p className="muted">Loading doctors...</p>
        )}

        {!loading && doctors.length === 0 && (
          <p className="muted">No doctors found.</p>
        )}

        <div className="grid">
          {doctors.map((doctor) => (
            <article className="tile" key={doctor.id}>
              <h3>{doctor.fullName}</h3>

              <p>{doctor.specialisation}</p>

              <p className="muted">
                {doctor.qualifications}
              </p>

              {doctor.bio && <p>{doctor.bio}</p>}

              <p>
                <strong>
                  Consultation fee: LKR{" "}
                  {Number(doctor.consultationFee).toLocaleString("en-LK")}
                </strong>
              </p>

              <button
                type="button"
                onClick={() => selectDoctor(doctor.fullName)}
              >
                Select Doctor
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Session results */}
      {searched && (
        <section style={{ marginTop: 32 }}>
          <h2>Available Sessions</h2>

          {!loading && sessions.length === 0 && (
            <p className="muted">
              No matching sessions found.
            </p>
          )}

          <div className="grid">
            {sessions.map((session) => (
              <article className="tile" key={session.id}>
                <h3>{session.doctorName}</h3>

                <p>{session.specialisationName}</p>

                <p>
                  Date: {session.sessionDate}
                </p>

                <p>
                  Time: {session.startTime} - {session.endTime}
                </p>

                <p>
                  Session type: {session.sessionType}
                </p>

                <p>
                  Room: {session.roomName || "Online"}
                </p>

                <p>
                  Fee: LKR{" "}
                  {Number(session.fee).toLocaleString("en-LK")}
                </p>

                <p>
                  Remaining slots: {session.numbersLeft}
                </p>

                <p>
                  Status: {session.status}
                </p>

                {/* Appointment booking */}
                {bookingResults[session.id] ? (
                  <div className="success" role="status">
                    <h3>Appointment Booked Successfully!</h3>

                    <p>
                      Booking Reference:{" "}
                      <strong>
                        {bookingResults[session.id].bookingReference}
                      </strong>
                    </p>

                    <p>
                      Appointment Number:{" "}
                      {bookingResults[session.id].appointmentNumber}
                    </p>

                    <p>
                      Doctor: {bookingResults[session.id].doctorName}
                    </p>

                    <p>
                      Date: {bookingResults[session.id].sessionDate}
                    </p>

                    <p>
                      Status:{" "}
                      {bookingResults[session.id].appointmentStatus}
                    </p>

                    <p>
                      Payment: {bookingResults[session.id].paymentStatus}
                    </p>
                  </div>
                ) : (
                  <>
                    <label>
                      Reason for visit

                      <textarea
                        value={reasons[session.id] ?? ""}
                        onChange={(event) =>
                          setReasons((prev) => ({
                            ...prev,
                            [session.id]: event.target.value,
                          }))
                        }
                        placeholder="Enter reason for your appointment"
                        maxLength={1000}
                        rows={3}
                      />
                    </label>

                    {bookingErrors[session.id] && (
                      <p className="error" role="alert">
                        {bookingErrors[session.id]}
                      </p>
                    )}

                    <button
                      type="button"
                      disabled={
                        bookingSessionId !== null ||
                        session.status !== "OPEN" ||
                        session.numbersLeft <= 0
                      }
                      onClick={() => handleBookAppointment(session)}
                    >
                      {bookingSessionId === session.id
                        ? "Booking..."
                        : "Book Appointment"}
                    </button>
                  </>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}


================================================================================
FILE: frontend/src/components/SiteHeader.tsx
================================================================================

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LogoutButton } from "./LogoutButton";

interface UserProfile {
  userId: string;
  role: "CUSTOMER" | "DOCTOR" | "MANAGER" | "ADMIN";
  fullName: string;
  email: string;
  mustChangePassword: boolean;
}

const ROLE_LINKS: Record<string, { label: string; href: string }> = {
  CUSTOMER: { label: "Patient Dashboard", href: "/patient" },
  DOCTOR: { label: "Doctor Portal", href: "/doctor" },
  MANAGER: { label: "Manager Desk", href: "/manager" },
  ADMIN: { label: "Admin Console", href: "/admin" }
};

export function SiteHeader() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me")
      .then((res) => {
        if (!res.ok) {
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (active) {
          setUser(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setUser(null);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <header className="topbar">
      <Link className="brand" href="/">
        Lanka Care · MediChannel
      </Link>
      <nav className="nav" style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <Link href="/doctors">Doctors</Link>
        {loading ? (
          <span style={{ fontSize: "0.9rem", opacity: 0.7 }}>Loading…</span>
        ) : user ? (
          <>
            {ROLE_LINKS[user.role] && (
              <Link href={ROLE_LINKS[user.role].href} style={{ fontWeight: 600 }}>
                {ROLE_LINKS[user.role].label}
              </Link>
            )}
            <span style={{ fontSize: "0.92rem", fontWeight: 500 }}>
              {user.fullName}
            </span>
            <LogoutButton />
          </>
        ) : (
          <>
            <Link href="/login">Log in</Link>
            <Link href="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}


================================================================================
FILE: frontend/src/lib/api.ts
================================================================================

const API_URL = process.env.API_URL ?? "http://localhost:8080";

export function extractClientIp(request: Request): string | undefined {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return undefined;
}

export async function backendFetch(
  path: string,
  init: RequestInit = {},
  token?: string | null,
  extraHeaders?: Record<string, string>
) {
  const headers = new Headers(init.headers);
  headers.set("Content-Type", headers.get("Content-Type") ?? "application/json");
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  if (extraHeaders) {
    for (const [key, value] of Object.entries(extraHeaders)) {
      if (value) {
        headers.set(key, value);
      }
    }
  }
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers,
    cache: "no-store"
  });
  return response;
}


================================================================================
FILE: frontend/src/lib/cookies.ts
================================================================================

import { cookies } from "next/headers";

export const ACCESS_COOKIE = "mc_token";

export async function cookieOptions() {
  const secure = process.env.COOKIE_SECURE === "true" || process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure,
    sameSite: "strict" as const,
    path: "/",
    maxAge: 60 * 60 * 8
  };
}

export async function setAccessCookie(token: string) {
  const store = await cookies();
  store.set(ACCESS_COOKIE, token, await cookieOptions());
}

export async function clearAccessCookie() {
  const store = await cookies();
  store.set(ACCESS_COOKIE, "", { ...(await cookieOptions()), maxAge: 0 });
}

export async function getAccessToken() {
  const store = await cookies();
  return store.get(ACCESS_COOKIE)?.value ?? null;
}


================================================================================
FILE: frontend/src/lib/portalClient.ts
================================================================================

import type { ApiErrorResponse } from "@/types/portal";

export class PortalApiError extends Error {
  status: number;
  fields: Record<string, string>;

  constructor(
    status: number,
    message: string,
    fields: Record<string, string> = {}
  ) {
    super(message);
    this.name = "PortalApiError";
    this.status = status;
    this.fields = fields;
  }
}

export async function portalRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const normalized = path.startsWith("/") ? path.slice(1) : path;
  const headers = new Headers(options.headers);
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`/api/proxy/${normalized}`, {
    ...options,
    headers,
    cache: "no-store"
  });

  const text = await response.text();
  let parsed: unknown = null;
  if (text) {
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = null;
    }
  }

  if (!response.ok) {
    const err = (parsed ?? {}) as ApiErrorResponse;
    throw new PortalApiError(
      response.status,
      err.message || `Request failed (${response.status})`,
      err.fields ?? {}
    );
  }

  return parsed as T;
}

export function buildQuery(
  params: Record<string, string | number | boolean | null | undefined>
): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      search.set(key, String(value));
    }
  }
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

export function formatLkr(amount: number | string | null | undefined): string {
  const numeric = typeof amount === "string" ? Number(amount) : (amount ?? 0);
  return `LKR ${numeric.toLocaleString("en-LK", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

export function toTimeInput(value: string | null | undefined): string {
  if (!value) {
    return "";
  }
  return value.slice(0, 5);
}

export function formatTime12h(value: string | null | undefined): string {
  if (!value) {
    return "—";
  }
  const [hourStr, minStr] = value.split(":");
  const hour = Number(hourStr);
  const minute = Number(minStr ?? "0");
  if (Number.isNaN(hour) || Number.isNaN(minute)) {
    return value;
  }
  const suffix = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  return `${displayHour}:${String(minute).padStart(2, "0")} ${suffix}`;
}

export function addMinutesToTime(
  startTime: string,
  extraMinutes: number
): string {
  const [hStr, mStr] = startTime.split(":");
  const total =
    Number(hStr || 0) * 60 + Number(mStr || 0) + Math.max(0, extraMinutes);
  const hours = Math.floor(total / 60) % 24;
  const minutes = total % 60;
  return formatTime12h(
    `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`
  );
}

export function todayColomboIso(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Colombo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const year = parts.find((p) => p.type === "year")?.value ?? "2026";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}


================================================================================
FILE: frontend/src/middleware.ts
================================================================================

import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE } from "@/lib/cookies";

// Role-to-home URL mapping for UX routing
const ROLE_HOME: Record<string, string> = {
  CUSTOMER: "/patient",
  DOCTOR: "/doctor",
  MANAGER: "/manager",
  ADMIN: "/admin"
};

/**
 * Decode base64url JWT payload WITHOUT signature verification.
 * The Next.js frontend must never hold the JWT secret key.
 * NOTE: This frontend middleware handles UX routing only. Real security and
 * authorization boundaries are strictly enforced server-side by Spring Security.
 */
function decodeJwtPayload(token: string): { role?: string; exp?: number } | null {
  try {
    const parts = token.split(".");
    if (parts.length < 2) {
      return null;
    }
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const json = atob(base64);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const token = request.cookies.get(ACCESS_COOKIE)?.value;

  // 1. If no cookie exists, redirect to login with next query parameter
  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 2. Decode JWT payload without verifying signature
  const payload = decodeJwtPayload(token);

  // If token is malformed or expired, clear cookie and redirect to login
  if (!payload || !payload.exp || payload.exp * 1000 < Date.now()) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    const response = NextResponse.redirect(loginUrl);
    response.cookies.delete(ACCESS_COOKIE);
    return response;
  }

  const role = payload.role ?? "";
  const allowedPrefix = ROLE_HOME[role];

  // 3. Verify user's role matches target path
  // Rules:
  // - CUSTOMER only on /patient
  // - DOCTOR only on /doctor
  // - MANAGER only on /manager
  // - ADMIN only on /admin
  let matches = false;
  if (role === "CUSTOMER" && pathname.startsWith("/patient")) {
    matches = true;
  } else if (role === "DOCTOR" && pathname.startsWith("/doctor")) {
    matches = true;
  } else if (role === "MANAGER" && pathname.startsWith("/manager")) {
    matches = true;
  } else if (role === "ADMIN" && pathname.startsWith("/admin")) {
    matches = true;
  }

  if (!matches) {
    // Redirect user to their own area if logged in with different role
    const homePath = allowedPrefix ?? "/login";
    return NextResponse.redirect(new URL(homePath, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/patient/:path*",
    "/doctor/:path*",
    "/manager/:path*",
    "/admin/:path*"
  ]
};


================================================================================
FILE: frontend/src/styles/portal.css
================================================================================

/* MediChannel Clinical Portal Design System (Manager & Doctor Workspaces) */

.mc-shell {
  font-family: "Inter", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  max-width: 1260px;
  margin: 0 auto;
  padding: 24px 20px 72px;
  color: #0f2942;
}

/* Hero banner with soft sky-blue to crisp white gradient */
.mc-hero {
  background: linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 48%, #ffffff 100%);
  border: 1px solid #bae6fd;
  border-radius: 20px;
  padding: 26px 28px;
  box-shadow: 0 12px 32px rgba(2, 132, 199, 0.08);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
  margin-bottom: 22px;
}

.mc-hero-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #0369a1;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid #bae6fd;
  padding: 5px 12px;
  border-radius: 999px;
  margin-bottom: 10px;
}

.mc-hero h1 {
  margin: 0 0 6px;
  font-size: 1.85rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #0c2a44;
}

.mc-hero p {
  margin: 0;
  color: #47627a;
  font-size: 0.96rem;
  max-width: 640px;
  line-height: 1.5;
}

.mc-hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.mc-clock-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #ffffff;
  border: 1px solid #bae6fd;
  color: #0369a1;
  font-weight: 600;
  font-size: 0.86rem;
  padding: 9px 14px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(2, 132, 199, 0.06);
}

/* KPI summary strip */
.mc-stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 14px;
  margin-bottom: 22px;
}

.mc-stat-card {
  background: #ffffff;
  border: 1px solid #dbeafe;
  border-radius: 16px;
  padding: 18px 20px;
  box-shadow: 0 6px 20px rgba(15, 41, 66, 0.04);
  transition: transform 0.16s ease, box-shadow 0.16s ease;
}

.mc-stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 26px rgba(2, 132, 199, 0.09);
}

.mc-stat-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #5b748d;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.mc-stat-value {
  font-size: 1.75rem;
  font-weight: 800;
  color: #0c2a44;
  margin-top: 6px;
  line-height: 1.1;
}

.mc-stat-sub {
  font-size: 0.8rem;
  color: #64748b;
  margin-top: 4px;
}

/* Segmented navigation tabs */
.mc-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  background: linear-gradient(180deg, #f0f9ff 0%, #ffffff 100%);
  border: 1px solid #dbeafe;
  padding: 8px;
  border-radius: 16px;
  margin-bottom: 22px;
}

.mc-tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 11px;
  border: 1px solid transparent;
  background: transparent;
  color: #33526d;
  font-weight: 600;
  font-size: 0.92rem;
  cursor: pointer;
  transition: all 0.16s ease;
}

.mc-tab:hover {
  background: #e0f2fe;
  color: #0369a1;
}

.mc-tab-active {
  background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
  color: #ffffff;
  box-shadow: 0 6px 16px rgba(2, 132, 199, 0.28);
}

.mc-tab-active:hover {
  background: linear-gradient(135deg, #0369a1 0%, #075985 100%);
  color: #ffffff;
}

/* Main workspace surface card */
.mc-panel {
  background: #ffffff;
  border: 1px solid #e2ecf5;
  border-radius: 18px;
  padding: 22px 24px;
  box-shadow: 0 10px 28px rgba(15, 41, 66, 0.05);
}

.mc-panel-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  margin-bottom: 18px;
  padding-bottom: 16px;
  border-bottom: 1px solid #eef4fa;
}

.mc-panel-title {
  margin: 0;
  font-size: 1.22rem;
  font-weight: 700;
  color: #0c2a44;
}

.mc-panel-subtitle {
  margin: 3px 0 0;
  font-size: 0.88rem;
  color: #5b748d;
}

/* Filter toolbar */
.mc-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  margin-bottom: 18px;
}

.mc-input,
.mc-select,
.mc-textarea {
  font-family: inherit;
  font-size: 0.92rem;
  color: #0f2942;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 11px;
  padding: 10px 13px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  width: 100%;
}

.mc-toolbar .mc-input,
.mc-toolbar .mc-select {
  width: auto;
  min-width: 180px;
}

.mc-toolbar .mc-search-input {
  flex: 1 1 240px;
}

.mc-input:focus,
.mc-select:focus,
.mc-textarea:focus {
  outline: none;
  border-color: #0284c7;
  box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);
}

.mc-input-error {
  border-color: #dc2626 !important;
  background: #fef2f2;
}

.mc-textarea {
  resize: vertical;
  min-height: 92px;
  line-height: 1.5;
}

/* Buttons */
.mc-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  font-family: inherit;
  font-size: 0.88rem;
  font-weight: 600;
  padding: 10px 16px;
  border-radius: 11px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;
}

.mc-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.mc-btn-sm {
  padding: 6px 11px;
  font-size: 0.8rem;
  border-radius: 9px;
}

.mc-btn-primary {
  background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(2, 132, 199, 0.24);
}

.mc-btn-primary:hover:not(:disabled) {
  background: linear-gradient(135deg, #0369a1 0%, #075985 100%);
}

.mc-btn-secondary {
  background: #f0f9ff;
  color: #0369a1;
  border-color: #bae6fd;
}

.mc-btn-secondary:hover:not(:disabled) {
  background: #e0f2fe;
}

.mc-btn-ghost {
  background: #ffffff;
  color: #334155;
  border-color: #cbd5e1;
}

.mc-btn-ghost:hover:not(:disabled) {
  background: #f8fafc;
  border-color: #94a3b8;
}

.mc-btn-success {
  background: #059669;
  color: #ffffff;
}

.mc-btn-success:hover:not(:disabled) {
  background: #047857;
}

.mc-btn-warning {
  background: #fef3c7;
  color: #92400e;
  border-color: #fcd34d;
}

.mc-btn-warning:hover:not(:disabled) {
  background: #fde68a;
}

.mc-btn-danger {
  background: #fff1f2;
  color: #be123c;
  border-color: #fecdd3;
}

.mc-btn-danger:hover:not(:disabled) {
  background: #ffe4e6;
}

.mc-btn-danger-solid {
  background: #dc2626;
  color: #ffffff;
}

.mc-btn-danger-solid:hover:not(:disabled) {
  background: #b91c1c;
}

/* Responsive data tables */
.mc-table-wrap {
  width: 100%;
  overflow-x: auto;
  border: 1px solid #e2ecf5;
  border-radius: 14px;
}

.mc-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
  min-width: 680px;
}

.mc-table th {
  text-align: left;
  padding: 12px 14px;
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #47627a;
  background: #f8fbff;
  border-bottom: 1px solid #e2ecf5;
}

.mc-table td {
  padding: 13px 14px;
  border-bottom: 1px solid #f1f5f9;
  vertical-align: middle;
}

.mc-table tbody tr:last-child td {
  border-bottom: none;
}

.mc-table tbody tr:hover {
  background: #f8fcff;
}

.mc-cell-main {
  font-weight: 600;
  color: #0c2a44;
}

.mc-cell-sub {
  font-size: 0.8rem;
  color: #64748b;
  margin-top: 2px;
}

.mc-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}

/* Semantic status pills */
.mc-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  padding: 4px 10px;
  border-radius: 999px;
  white-space: nowrap;
}

.mc-badge-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
}

.mc-badge-pulse .mc-badge-dot {
  animation: mcPulse 1.4s infinite ease-in-out;
}

@keyframes mcPulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.35; transform: scale(0.8); }
}

.mc-badge-emerald { background: #dcfce7; color: #166534; }
.mc-badge-sky     { background: #e0f2fe; color: #075985; }
.mc-badge-indigo  { background: #e0e7ff; color: #3730a3; }
.mc-badge-amber   { background: #fef3c7; color: #92400e; }
.mc-badge-rose    { background: #ffe4e6; color: #9f1239; }
.mc-badge-slate   { background: #f1f5f9; color: #475569; }

/* Modal overlay and dialog */
.mc-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(12, 42, 68, 0.48);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  z-index: 1000;
}

.mc-modal {
  background: #ffffff;
  border: 1px solid #dbeafe;
  border-radius: 20px;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 24px 60px rgba(12, 42, 68, 0.25);
  overflow: hidden;
}

.mc-modal-header {
  background: linear-gradient(135deg, #e0f2fe 0%, #f8fcff 100%);
  padding: 18px 22px;
  border-bottom: 1px solid #dbeafe;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.mc-modal-header h2 {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 700;
  color: #0c2a44;
}

.mc-modal-header p {
  margin: 4px 0 0;
  font-size: 0.85rem;
  color: #47627a;
}

.mc-modal-close {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  color: #334155;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  cursor: pointer;
  padding: 0;
  font-size: 1.1rem;
  line-height: 1;
}

.mc-modal-close:hover {
  background: #f1f5f9;
}

.mc-modal-body {
  padding: 20px 22px;
  overflow-y: auto;
}

.mc-modal-footer {
  padding: 14px 22px;
  border-top: 1px solid #eef4fa;
  background: #fafdff;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

/* Bound forms with per-field validation errors */
.mc-form {
  display: grid;
  gap: 14px;
  max-width: 100%;
}

.mc-form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.mc-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mc-label {
  font-size: 0.84rem;
  font-weight: 600;
  color: #1e3a5f;
}

.mc-required {
  color: #dc2626;
  margin-left: 3px;
}

.mc-field-hint {
  font-size: 0.78rem;
  color: #64748b;
}

.mc-field-error {
  font-size: 0.8rem;
  font-weight: 600;
  color: #dc2626;
}

/* Alerts, toasts, skeletons, empty states */
.mc-banner {
  border-radius: 13px;
  padding: 13px 16px;
  font-size: 0.9rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.mc-banner-error {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
}

.mc-banner-success {
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #065f46;
}

.mc-banner-info {
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  color: #075985;
}

.mc-empty {
  text-align: center;
  padding: 44px 20px;
  border: 1px dashed #cbd5e1;
  border-radius: 16px;
  background: linear-gradient(180deg, #fafdff 0%, #ffffff 100%);
}

.mc-empty h3 {
  margin: 10px 0 6px;
  font-size: 1.05rem;
  color: #0c2a44;
}

.mc-empty p {
  margin: 0 0 16px;
  font-size: 0.9rem;
  color: #64748b;
}

.mc-skeleton-list {
  display: grid;
  gap: 10px;
}

.mc-skeleton-row {
  height: 52px;
  border-radius: 12px;
  background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
  background-size: 200% 100%;
  animation: mcShimmer 1.3s infinite linear;
}

@keyframes mcShimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* Pagination */
.mc-pagination {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
  font-size: 0.86rem;
  color: #47627a;
}

.mc-pagination-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* Doctor two-column cockpit (used in Stage 6) */
.mc-cockpit {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 20px;
  align-items: start;
}

.mc-serving-card {
  background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
  color: #ffffff;
  border-radius: 18px;
  padding: 20px 22px;
  box-shadow: 0 12px 28px rgba(2, 132, 199, 0.25);
  margin-bottom: 16px;
}

.mc-serving-number {
  font-size: 2.6rem;
  font-weight: 800;
  line-height: 1;
}

.mc-security-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #065f46;
  font-size: 0.76rem;
  font-weight: 700;
  padding: 5px 11px;
  border-radius: 999px;
}

/* Mobile responsiveness */
@media (max-width: 900px) {
  .mc-cockpit {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .mc-shell {
    padding: 16px 12px 56px;
  }
  .mc-hero {
    padding: 20px 18px;
  }
  .mc-hero h1 {
    font-size: 1.45rem;
  }
  .mc-panel {
    padding: 16px;
  }
  .mc-form-row {
    grid-template-columns: 1fr;
  }
  .mc-toolbar .mc-input,
  .mc-toolbar .mc-select {
    width: 100%;
  }
}

/* Clean print layout for prescriptions in Stage 6 */
@media print {
  .topbar,
  .mc-no-print {
    display: none !important;
  }
  .mc-shell {
    max-width: 100%;
    padding: 0;
  }
  .mc-panel {
    box-shadow: none;
    border: 1px solid #cbd5e1;
  }
}


================================================================================
FILE: frontend/src/types/portal.ts
================================================================================

export type SessionType = "PHYSICAL" | "ONLINE";

export type SessionStatus =
  | "SCHEDULED"
  | "OPEN"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export type AppointmentStatus =
  | "BOOKED"
  | "ARRIVED"
  | "IN_CONSULTATION"
  | "COMPLETED"
  | "NO_SHOW"
  | "CANCELLED";

export type PaymentStatus = "PENDING" | "PAID";

export interface PageResponse<T> {
  items: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface ApiErrorResponse {
  timestamp?: string;
  status?: number;
  error?: string;
  message?: string;
  path?: string;
  fields?: Record<string, string>;
}

export interface Specialisation {
  id: string;
  name: string;
  description: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Room {
  id: string;
  name: string;
  location: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DoctorProfile {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  specialisationId: string;
  specialisationName: string;
  slmcNumber: string;
  qualifications: string;
  consultationFee: number;
  bio: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DoctorUserOption {
  userId: string;
  fullName: string;
  email: string;
}

export interface ChannelSession {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorSlmcNumber: string;
  specialisationId: string;
  specialisationName: string;
  roomId: string | null;
  roomName: string | null;
  roomLocation: string | null;
  sessionDate: string;
  startTime: string;
  endTime: string;
  sessionType: SessionType;
  maxPatients: number;
  minutesPerPatient: number;
  fee: number;
  delayMinutes: number;
  status: SessionStatus;
  nowServing: number | null;
  bookedCount: number;
  numbersLeft: number;
  createdAt: string;
  updatedAt: string;
}

export interface PublicSession {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorQualifications: string;
  specialisationId: string;
  specialisationName: string;
  roomName: string | null;
  roomLocation: string | null;
  sessionDate: string;
  startTime: string;
  endTime: string;
  sessionType: SessionType;
  maxPatients: number;
  minutesPerPatient: number;
  fee: number;
  delayMinutes: number;
  status: SessionStatus;
  nowServing: number | null;
  numbersLeft: number;
}

export interface DoctorSessionSummary {
  id: string;
  sessionDate: string;
  startTime: string;
  endTime: string;
  sessionType: SessionType;
  roomName: string | null;
  roomLocation: string | null;
  maxPatients: number;
  minutesPerPatient: number;
  fee: number;
  delayMinutes: number;
  status: SessionStatus;
  nowServing: number | null;
  totalActiveBookings: number;
  arrivedCount: number;
  completedCount: number;
  noShowCount: number;
  currentAppointmentId: string | null;
}

export interface QueueAppointment {
  appointmentId: string;
  appointmentNumber: number;
  bookingReference: string;
  patientId: string;
  patientName: string;
  appointmentType: SessionType;
  status: AppointmentStatus;
  paymentStatus: PaymentStatus;
  estimatedTime: string;
  reasonForVisit: string;
  hasConsultation: boolean;
  consultationReadOnly: boolean;
}

export interface DoctorSessionQueue {
  session: DoctorSessionSummary;
  queue: QueueAppointment[];
}

export interface ConsultationRecord {
  id: string;
  appointmentId: string;
  appointmentNumber: number;
  bookingReference: string;
  appointmentStatus: AppointmentStatus;
  sessionType: SessionType;
  sessionDate: string;
  sessionStartTime: string;
  roomName: string | null;
  doctorId: string;
  doctorName: string;
  doctorSlmcNumber: string;
  doctorQualifications: string;
  specialisationName: string;
  patientId: string;
  patientName: string;
  reasonForVisit: string;
  diagnosis: string | null;
  advice: string | null;
  prescription: string | null;
  readOnly: boolean;
  startedAt: string;
  endedAt: string | null;
  updatedAt: string;
}

export interface PatientAppointment {
  appointmentId: string;
  bookingReference: string;
  appointmentNumber: number;
  doctorName: string;
  specialisationName: string;
  sessionDate: string;
  startTime: string;
  estimatedTime: string;
  sessionType: SessionType;
  fee: number;
  roomName: string;
  nowServing: number | null;
  status: AppointmentStatus;
  paymentStatus: PaymentStatus;
}


================================================================================
FILE: frontend/tsconfig.json
================================================================================

{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}


================================================================================
FILE: README.md
================================================================================

# Lanka Care Hospital — MediChannel

A secure, real-time hospital channelling and appointment system built with **Next.js 15 (App Router)**, **Spring Boot 3.4.5 (Java 21)**, and **PostgreSQL 16+**.

---

## 1. System Overview

MediChannel solves the manual channelling bottlenecks of Lanka Care Hospital, Colombo:
- **Patients (CUSTOMER)**: Search doctors, see live remaining slots, book physical or online appointments, follow real-time queue status ("now serving"), consult via private encrypted WebSockets, read prescriptions, and submit feedback.
- **Doctors**: Manage daily session queues, call next patient, conduct encrypted consultations, write clinical advice/prescriptions, mark completed or no-show.
- **Managers**: Manage doctor profiles, specialisations, rooms, sessions, reception check-in (arrival & payment), walk-in bookings, notices, and analytics.
- **Administrators**: Create and manage doctor/manager accounts, reset staff passwords, inspect immutable audit logs.
- **Medical Privacy Guard**: Strict server-side enforcement blocking ADMIN and MANAGER roles from ever accessing clinical notes, prescriptions, reasons for visit, or chat logs.

---

## 2. Directory Structure (Monorepo)

```
Hospital Channelling and Appointment System/
├── backend/                     # Spring Boot 3.4.5 (Java 21) REST API & STOMP WebSockets (Port 8080)
│   ├── src/main/java/com/medichannel/
│   │   ├── bootstrap/          # Startup data seeding & initial Admin creation
│   │   ├── config/             # Security, Cache, WebMvc, WebSockets
│   │   ├── controller/         # REST Controllers (Auth, Public, Health, etc.)
│   │   ├── dto/                # Data Transfer Objects
│   │   ├── entity/             # 13 JPA Entities
│   │   ├── enums/              # Roles, statuses, actions
│   │   ├── exception/          # Global Exception Handler (standard JSON error format)
│   │   ├── repository/         # Spring Data JPA Repositories
│   │   ├── security/           # AES-256-GCM converter, HMAC-SHA256 hasher, JWT filters
│   │   ├── service/            # Core business services & cache components
│   │   └── validation/         # Custom Sri Lankan NIC, phone, and password validators
│   ├── src/main/resources/
│   │   ├── db/                 # schema.sql and seed-data.sql
│   │   └── application.yml     # Application configuration
│   ├── Dockerfile              # Multi-stage production container build
│   └── pom.xml
├── frontend/                    # Next.js 15 (App Router, TypeScript) (Port 3000)
│   ├── src/app/                # Route groups ((public), patient, doctor, manager, admin)
│   │   └── api/auth/           # Route Handlers for HttpOnly & Secure JWT cookies
│   ├── src/lib/                # API helpers, client IP forwarding, cookie managers
│   ├── Dockerfile              # Multi-stage container build
│   └── package.json
├── database/                    # Database definitions and migration scripts
│   ├── schema.sql              # 13 tables, keys, constraints, exclusion rules, and triggers
│   └── seed-data.sql           # Reference specialisations & rooms
├── docs/                        # System documentation, security evidence & verification checklists
│   ├── architecture.md         # Monorepo architecture and security reference
│   ├── erd.md                  # Entity Relationship Diagram & data dictionary
│   ├── pgadmin-setup-guide.md  # Step-by-step pgAdmin 4 local database setup
│   ├── websocket-security-contract.md # Member 4 STOMP WebSocket contract
│   ├── ai-usage-declaration.md # Generative AI usage declaration template (SLIIT)
│   ├── security-evidence-checklist.md # Viva & report screenshot checklist
│   └── audit-log-immutability-verification.md # psql trigger verification steps
├── docker-compose.yml           # Local multi-container orchestration
├── .env.example                 # Environment variable templates
└── README.md
```

---

## 3. Quick Start: Local PostgreSQL & pgAdmin 4

### Step 1: Ensure PostgreSQL Service Is Running
Open Windows PowerShell as Administrator:
```powershell
net start postgresql-x64-18
```
*(Or open `services.msc` and ensure `postgresql-x64-18` is Started)*.

### Step 2: Initialize Database via pgAdmin 4
1. Open **pgAdmin 4**.
2. Connect to your local PostgreSQL server with your master password.
3. Right-click **Databases** -> **Create** -> **Database...** -> name it **`medichannel`**.
4. Open the **Query Tool** on `medichannel`:
   - Open and execute `database/schema.sql` (Creates all 13 tables).
   - Open and execute `database/seed-data.sql` (Seeds specialisations and rooms).
5. For full details with screenshots/tips, see [docs/pgadmin-setup-guide.md](file:///d:/sem 4/Full stack development/assigment2/Hospital Channelling and Appointment System/docs/pgadmin-setup-guide.md).

### Step 3: Configure Environment Variables
Copy `.env.example` to `.env` (or configure in your shell / IDE):
```env
DATABASE_URL=jdbc:postgresql://localhost:5432/medichannel?sslmode=disable
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=CHANGE_ME_DATABASE_PASSWORD
AES_256_KEY=CHANGE_ME_base64_32_bytes
HMAC_SHA256_KEY=CHANGE_ME_base64_32_bytes
JWT_SECRET=CHANGE_ME_base64_48_bytes
```

---

## 4. Environment Variables

All secrets must be provided via environment variables or a local `.env` file (which is git-ignored). **Never commit real secret values to GitHub.**

| Variable Name | Required | Default / Fallback | How to Generate / Description |
| :--- | :---: | :--- | :--- |
| `DATABASE_URL` | No | `jdbc:postgresql://localhost:5432/medichannel?sslmode=disable` | JDBC connection string for local PostgreSQL or Neon Cloud DB |
| `DATABASE_USERNAME` | No | `postgres` | Database username |
| `DATABASE_PASSWORD` | **Yes** | *None (Fails fast if missing)* | Your local PostgreSQL or Neon DB password |
| `AES_256_KEY` | **Yes** | *None (Fails fast if missing)* | Generate via: `openssl rand -base64 32` (Must decode to 32 bytes) |
| `HMAC_SHA256_KEY` | **Yes** | *None (Fails fast if missing)* | Generate via: `openssl rand -base64 32` (Must decode to 32 bytes) |
| `JWT_SECRET` | **Yes** | *None (Fails fast if missing)* | Generate via: `openssl rand -base64 48` (At least 32 characters) |
| `JWT_EXPIRATION_MS` | No | `28800000` (8 hours) | Token lifespan in milliseconds |
| `ADMIN_EMAIL` | No | `admin@lankacare.lk` | Initial super-admin login email |
| `ADMIN_PASSWORD` | **Yes** | *None (Fails fast if missing)* | Super-admin initial password (must satisfy strong password policy) |
| `ADMIN_FULL_NAME` | No | `System Administrator` | Initial super-admin display name |
| `SEED_DEMO` | No | `false` | Set to `true` to seed fictional doctor, manager, and patient accounts |
| `SEED_PASSWORD` | Optional | *None* | Required if `SEED_DEMO=true` (initial password for demo accounts) |
| `FRONTEND_URL` | No | `http://localhost:3000` | Allowed CORS origin for Spring Boot |
| `API_URL` | No | `http://localhost:8080` | Backend API URL used by Next.js Route Handlers |
| `PORT` | No | `8080` | Backend HTTP listening port |
| `COOKIE_SECURE` | No | `false` | Set `true` in production (HTTPS) for `Secure` cookie flag |
| `PUBLIC_CACHE_TTL_SECONDS` | No | `120` | Caffeine cache TTL for public doctor and specialisation catalog |

---

## 4. Running with Docker Compose (Alternative)

If you have Docker Desktop installed, run the entire stack (PostgreSQL + Backend + Frontend):
```bash
docker compose up -d --build
```
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8080/api`
- Health check: `http://localhost:8080/api/health`

---

## 5. Security Architecture Highlights (Leader Implementation)

1. **AES-256-GCM JPA AttributeConverter**:
   - Random 12-byte IV generated per field write (`SecureRandom`).
   - Ciphertext authenticated with 128-bit GCM tag.
   - Encrypts: patient name, email, NIC, date of birth, phone, address, reason for visit, diagnosis, advice, prescription, chat messages.
2. **HMAC-SHA256 Blind Indexing**:
   - Generates deterministic hash for `email` and `nic` to allow fast index lookup and unique constraint enforcement without decrypting columns.
3. **Account Lockout**:
   - 5 failed login attempts trigger an automatic 15-minute lock.
   - Constant-time dummy password comparison on unknown email to eliminate user enumeration / timing attacks.
   - Generic error returned: `Invalid email or password`.
4. **Server-Side Medical Privacy Guard**:
   - Hardened `MedicalPrivacyFilter` and `MedicalPrivacyGuard` blocking ADMIN and MANAGER from clinical endpoints and records.
5. **HttpOnly, Secure & SameSite=Strict Cookies**:
   - Next.js Route Handlers (`/api/auth/login`, `/api/auth/register`, `/api/auth/logout`, `/api/auth/change-password`) manage JWT tokens inside `HttpOnly`, `Secure`, `SameSite=Strict` cookies (`mc_token`).
   - `SameSite=Strict` is safely applied because the frontend and backend are unified behind Next.js route handlers (`/api/auth/*`), eliminating CSRF vulnerabilities without requiring cross-site cookies.
6. **Real Client IP Forwarding**:
   - Next.js route handlers extract client IP from `X-Forwarded-For` and forward it upstream; Spring Boot's native forward-headers strategy populates `request.getRemoteAddr()`, logging real client IPs in `audit_logs` without storing them alongside PII.
7. **Database Immutability Triggers & Concurrency Constraints**:
   - PostgreSQL trigger `prevent_audit_log_change()` rejects any `UPDATE`, `DELETE`, or `TRUNCATE` on `audit_logs`.
   - GIST exclusion constraints prevent overlapping sessions for the same doctor or room.
   - Row-level pessimistic write locking (`findByIdForUpdate`) prevents race conditions during concurrent appointment bookings (BR-03 max_patients cap).
8. **Public Catalog Caching & Compression**:
   - In-memory Caffeine cache with 120s TTL for doctors and specialisations (Spring proxy self-invocation resolved via `PublicDoctorCatalogCache`).
   - `Cache-Control: public, max-age=120` for catalog; `Cache-Control: no-store` for all PII and clinical data.
   - Gzip compression enabled for all JSON responses > 1KB.

---

## 6. Live Deployment Links

| Component | Platform | URL |
| :--- | :--- | :--- |
| **Frontend** | Vercel | *TBD (Deploying in Week 4)* |
| **Backend API** | Render / Railway | *TBD (Deploying in Week 4)* |
| **Database** | Neon PostgreSQL | *TBD (Connected)* |
