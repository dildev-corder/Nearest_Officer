package com.campus.backend_gn.request.repository;

import com.campus.backend_gn.common.enums.CertificateRequestStatus;
import com.campus.backend_gn.request.entity.CertificateRequest;
import com.campus.backend_gn.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.Instant;
import java.util.List;

public interface CertificateRequestRepository extends JpaRepository<CertificateRequest, Long> {

    List<CertificateRequest> findByCitizenOrderByCreatedAtDesc(User citizen);

    long countByStatus(CertificateRequestStatus status);

    long countByStatusAndCreatedAtBetween(CertificateRequestStatus status, Instant start, Instant end);
}


