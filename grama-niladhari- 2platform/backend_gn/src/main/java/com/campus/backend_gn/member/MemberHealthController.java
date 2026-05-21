package com.campus.backend_gn.member;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/admin/member-health")
public class MemberHealthController {
    @Autowired
    private MemberHealthService healthService;

    @GetMapping
    public List<MemberHealth> getAllHealthRecords() {
        return healthService.getAllHealthRecords();
    }

    @GetMapping("/{id}")
    public Optional<MemberHealth> getHealthById(@PathVariable Long id) {
        return healthService.getHealthById(id);
    }

    @PostMapping
    public MemberHealth createHealth(@RequestBody MemberHealth health) {
        return healthService.saveHealth(health);
    }

    @PutMapping("/{id}")
    public MemberHealth updateHealth(@PathVariable Long id, @RequestBody MemberHealth health) {
        health.setId(id);
        return healthService.saveHealth(health);
    }

    @DeleteMapping("/{id}")
    public void deleteHealth(@PathVariable Long id) {
        healthService.deleteHealth(id);
    }
}
