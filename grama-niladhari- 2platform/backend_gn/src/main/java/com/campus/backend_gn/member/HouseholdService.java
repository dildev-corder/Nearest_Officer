package com.campus.backend_gn.member;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class HouseholdService {
    @Autowired
    private HouseholdRepository householdRepository;

    @Autowired
    private HouseDetailsRepository houseDetailsRepository;

    @Autowired
    private VillageMemberRepository memberRepository;

    public List<Household> getAllHouseholds() {
        return householdRepository.findAll();
    }

    public Optional<Household> getHouseholdById(Long id) {
        return householdRepository.findById(id);
    }

    public Optional<Household> getHouseholdByNumber(String householdHeadNumber) {
        return householdRepository.findByHouseholdHeadNumber(householdHeadNumber);
    }

    public Household createHousehold(String householdHeadNumber, String specialNotes) {
        Household household = new Household();
        household.setHouseholdHeadNumber(householdHeadNumber);
        household.setCreatedDate(LocalDateTime.now());
        household.setSpecialNotes(specialNotes);
        return householdRepository.save(household);
    }

    public Household updateHousehold(Long id, String specialNotes) {
        Optional<Household> opt = householdRepository.findById(id);
        if (opt.isPresent()) {
            Household household = opt.get();
            household.setSpecialNotes(specialNotes);
            return householdRepository.save(household);
        }
        return null;
    }

    public void deleteHousehold(Long id) {
        householdRepository.deleteById(id);
    }

    public HouseDetails saveHouseDetails(Long householdId, HouseDetails houseDetails) {
        Optional<Household> opt = householdRepository.findById(householdId);
        if (opt.isPresent()) {
            houseDetails.setHousehold(opt.get());
            return houseDetailsRepository.save(houseDetails);
        }
        return null;
    }

    public HouseDetails getHouseDetails(Long householdId) {
        return houseDetailsRepository.findByHouseholdId(householdId);
    }

    public List<VillageMember> getHouseholdMembers(Long householdId) {
        return memberRepository.findByHouseholdId(householdId);
    }

    public VillageMember getHouseholdHead(Long householdId) {
        List<VillageMember> heads = memberRepository.findByHouseholdIdAndIsHeadOfHouseholdTrue(householdId);
        return heads.isEmpty() ? null : heads.get(0);
    }
}
