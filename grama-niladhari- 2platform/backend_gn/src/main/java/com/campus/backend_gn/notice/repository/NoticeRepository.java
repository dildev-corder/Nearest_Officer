package com.campus.backend_gn.notice.repository;

import com.campus.backend_gn.notice.entity.Notice;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NoticeRepository extends JpaRepository<Notice, Long> {
}


