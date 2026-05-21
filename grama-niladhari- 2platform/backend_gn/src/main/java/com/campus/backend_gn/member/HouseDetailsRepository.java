package com.campus.backend_gn.member;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface HouseDetailsRepository extends JpaRepository<HouseDetails, Long> {
    HouseDetails findByHouseholdId(Long householdId);
}
