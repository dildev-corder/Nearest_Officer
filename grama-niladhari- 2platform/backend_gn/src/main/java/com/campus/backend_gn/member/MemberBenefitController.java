package com.campus.backend_gn.member;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/admin/member-benefits")
public class MemberBenefitController {
    @Autowired
    private MemberBenefitService benefitService;

    @GetMapping
    public List<MemberBenefit> getAllBenefits() {
        return benefitService.getAllBenefits();
    }

    @GetMapping("/{id}")
    public Optional<MemberBenefit> getBenefitById(@PathVariable Long id) {
        return benefitService.getBenefitById(id);
    }

    @PostMapping
    public MemberBenefit createBenefit(@RequestBody MemberBenefit benefit) {
        return benefitService.saveBenefit(benefit);
    }

    @PutMapping("/{id}")
    public MemberBenefit updateBenefit(@PathVariable Long id, @RequestBody MemberBenefit benefit) {
        benefit.setId(id);
        return benefitService.saveBenefit(benefit);
    }

    @DeleteMapping("/{id}")
    public void deleteBenefit(@PathVariable Long id) {
        benefitService.deleteBenefit(id);
    }
}
