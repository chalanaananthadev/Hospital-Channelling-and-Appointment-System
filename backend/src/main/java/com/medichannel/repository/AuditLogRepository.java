package com.medichannel.repository;

import com.medichannel.entity.AuditLog;
import com.medichannel.enums.AuditAction;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.UUID;

public interface AuditLogRepository extends JpaRepository<AuditLog, UUID> {

    @EntityGraph(attributePaths = "user")
    @Query("""
            SELECT a FROM AuditLog a
            WHERE (:action IS NULL OR a.action = :action)
            ORDER BY a.createdAt DESC
            """)
    Page<AuditLog> listRecent(
            @Param("action") AuditAction action,
            Pageable pageable
    );

    @EntityGraph(attributePaths = {"user"})
    @Query("""
            SELECT a FROM AuditLog a
            WHERE (:hasAction = false OR a.action = :action)
              AND a.createdAt >= :fromInstant
              AND a.createdAt < :toInstant
              AND (:hasIp = false OR LOWER(a.ipAddress) LIKE :ipPattern)
            ORDER BY a.createdAt DESC
            """)
    Page<AuditLog> searchAuditLogs(
            @Param("hasAction") boolean hasAction,
            @Param("action") AuditAction action,
            @Param("fromInstant") Instant fromInstant,
            @Param("toInstant") Instant toInstant,
            @Param("hasIp") boolean hasIp,
            @Param("ipPattern") String ipPattern,
            Pageable pageable
    );

    long countByCreatedAtAfter(java.time.Instant since);
}
