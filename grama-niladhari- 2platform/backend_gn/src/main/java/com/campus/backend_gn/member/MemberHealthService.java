package com.campus.backend_gn.member;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MemberHealthService {
    @Autowired
    private MemberHealthRepository healthRepository;

    public List<MemberHealth> getAllHealthRecords() {
        return healthRepository.findAll();
    }

    public Optional<MemberHealth> getHealthById(Long id) {
        return healthRepository.findById(id);
    }

    public MemberHealth saveHealth(MemberHealth health) {
        return healthRepository.save(health);
    }

    public void deleteHealth(Long id) {
        healthRepository.deleteById(id);
    }
}
