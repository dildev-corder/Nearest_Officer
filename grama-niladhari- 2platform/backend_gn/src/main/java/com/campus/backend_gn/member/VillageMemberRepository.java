package com.campus.backend_gn.member;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface VillageMemberRepository extends JpaRepository<VillageMember, Long> {
    List<VillageMember> findByHouseholdId(Long householdId);
    List<VillageMember> findByHouseholdIdAndIsHeadOfHouseholdTrue(Long householdId);
    
    @Query("SELECT DISTINCT m FROM VillageMember m LEFT JOIN FETCH m.benefits")
    List<VillageMember> findAllWithBenefits();
}

