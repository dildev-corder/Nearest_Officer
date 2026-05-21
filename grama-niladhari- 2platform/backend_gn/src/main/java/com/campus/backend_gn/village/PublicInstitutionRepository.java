package com.campus.backend_gn.village;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PublicInstitutionRepository extends JpaRepository<PublicInstitution, Long> {
    List<PublicInstitution> findByType(String type);
}
