package com.medichannel.repository;
import com.medichannel.entity.ChatMessage;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.data.domain.Pageable;
import java.time.Instant;
import java.util.*;

public interface ChatMessageRepository extends JpaRepository<ChatMessage, UUID> {
    @EntityGraph(attributePaths = {"sender"})
    @Query("select m from ChatMessage m where m.consultation.id = :consultationId order by m.createdAt desc, m.id desc")
    List<ChatMessage> latest(@Param("consultationId") UUID consultationId, Pageable page);
    @EntityGraph(attributePaths = {"sender"})
    @Query("select m from ChatMessage m where m.consultation.id = :consultationId and (m.createdAt < :before or (m.createdAt = :before and m.id < :id)) order by m.createdAt desc, m.id desc")
    List<ChatMessage> older(@Param("consultationId") UUID consultationId, @Param("before") Instant before,
            @Param("id") UUID id, Pageable page);
}
