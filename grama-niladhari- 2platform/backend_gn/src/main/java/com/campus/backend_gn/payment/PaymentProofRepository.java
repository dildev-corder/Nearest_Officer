package com.campus.backend_gn.payment;

import com.campus.backend_gn.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PaymentProofRepository extends JpaRepository<PaymentProof, Long> {
    List<PaymentProof> findByCitizenOrderByCreatedAtDesc(User citizen);
}
