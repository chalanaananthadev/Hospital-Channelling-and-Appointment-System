package com.medichannel.repository;

import com.medichannel.entity.Notice;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface NoticeRepository extends JpaRepository<Notice, UUID> {

    List<Notice> findByPublishedTrueOrderByPublishedAtDesc();

    @EntityGraph(attributePaths = {"createdBy"})
    Page<Notice> findAllByOrderByCreatedAtDesc(Pageable pageable);
}
