package com.campus.backend_gn.member;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class VillageMemberService {
    @Autowired
    private VillageMemberRepository memberRepository;

    public List<VillageMember> getAllMembers() {
        return memberRepository.findAll();
    }

    public Optional<VillageMember> getMemberById(Long id) {
        return memberRepository.findById(id);
    }

    public List<VillageMember> getMembersByHousehold(Long householdId) {
        return memberRepository.findByHouseholdId(householdId);
    }

    public VillageMember saveMember(VillageMember member) {
        // Set parent reference for benefits
        if (member.getBenefits() != null) {
            member.getBenefits().forEach(benefit -> benefit.setMember(member));
        }
        // Set parent reference for health records
        if (member.getHealthRecords() != null) {
            member.getHealthRecords().forEach(health -> health.setMember(member));
        }
        // Set parent reference for lands
        if (member.getLands() != null) {
            member.getLands().forEach(land -> land.setMember(member));
        }
        return memberRepository.save(member);
    }

    public void deleteMember(Long id) {
        memberRepository.deleteById(id);
    }
}
