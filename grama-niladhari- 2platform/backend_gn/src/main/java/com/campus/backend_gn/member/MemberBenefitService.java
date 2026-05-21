package com.campus.backend_gn.member;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MemberBenefitService {
    @Autowired
    private MemberBenefitRepository benefitRepository;

    public List<MemberBenefit> getAllBenefits() {
        return benefitRepository.findAll();
    }

    public Optional<MemberBenefit> getBenefitById(Long id) {
        return benefitRepository.findById(id);
    }

    public MemberBenefit saveBenefit(MemberBenefit benefit) {
        return benefitRepository.save(benefit);
    }

    public void deleteBenefit(Long id) {
        benefitRepository.deleteById(id);
    }
}
