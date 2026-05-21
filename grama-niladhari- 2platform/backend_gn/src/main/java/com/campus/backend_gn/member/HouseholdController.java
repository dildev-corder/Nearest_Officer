package com.campus.backend_gn.member;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.campus.backend_gn.files.FileStorageService;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin/households")
@PreAuthorize("hasRole('ADMIN')")
public class HouseholdController {

    @Autowired
    private HouseholdService householdService;

    @Autowired
    private VillageMemberService memberService;

    @Autowired
    private FileStorageService fileStorageService;

    @GetMapping
    public ResponseEntity<List<HouseholdDTO>> getAllHouseholds() {
        List<Household> households = householdService.getAllHouseholds();
        List<HouseholdDTO> dtos = households.stream().map(this::toDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/{id}")
    public ResponseEntity<HouseholdDTO> getHousehold(@PathVariable Long id) {
        Optional<Household> household = householdService.getHouseholdById(id);
        if (household.isPresent()) {
            return ResponseEntity.ok(toDTO(household.get()));
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<HouseholdDTO> createHousehold(@RequestBody HouseholdDTO dto) {
        Household household = householdService.createHousehold(dto.getHouseholdHeadNumber(), dto.getSpecialNotes());
        return ResponseEntity.ok(toDTO(household));
    }

    @PutMapping("/{id}")
    public ResponseEntity<HouseholdDTO> updateHousehold(@PathVariable Long id, @RequestBody HouseholdDTO dto) {
        Household household = householdService.updateHousehold(id, dto.getSpecialNotes());
        if (household != null) {
            return ResponseEntity.ok(toDTO(household));
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteHousehold(@PathVariable Long id) {
        householdService.deleteHousehold(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{id}/members")
    public ResponseEntity<List<VillageMemberDTO>> getHouseholdMembers(@PathVariable Long id) {
        List<VillageMember> members = householdService.getHouseholdMembers(id);
        List<VillageMemberDTO> dtos = members.stream().map(this::toMemberDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @PostMapping("/{householdId}/members")
    public ResponseEntity<VillageMemberDTO> addFamilyMember(@PathVariable Long householdId, @RequestBody VillageMemberDTO dto) {
        Optional<Household> household = householdService.getHouseholdById(householdId);
        if (!household.isPresent()) {
            return ResponseEntity.notFound().build();
        }

        VillageMember member = new VillageMember();
        member.setName(dto.getName());
        member.setNic(dto.getNic());
        member.setGender(dto.getGender());
        member.setDateOfBirth(dto.getDateOfBirth());
        member.setAge(dto.getAge());
        member.setEducationalStatus(dto.getEducationalStatus());
        member.setOccupation(dto.getOccupation());
        member.setIsHeadOfHousehold(dto.getIsHeadOfHousehold() != null ? dto.getIsHeadOfHousehold() : false);
        member.setIsRegisteredVoter(dto.getIsRegisteredVoter() != null ? dto.getIsRegisteredVoter() : false);
        member.setHousehold(household.get());
        member.setAddress(dto.getAddress());
        member.setPhone(dto.getPhone());

        VillageMember saved = memberService.saveMember(member);
        
        // Add benefits if provided
        if (dto.getBenefits() != null && !dto.getBenefits().isEmpty()) {
            for (MemberBenefit benefit : dto.getBenefits()) {
                benefit.setMember(saved);
            }
            saved.setBenefits(dto.getBenefits());
        }
        
        // Add health records if provided
        if (dto.getHealthRecords() != null && !dto.getHealthRecords().isEmpty()) {
            for (MemberHealth healthRecord : dto.getHealthRecords()) {
                healthRecord.setMember(saved);
            }
            saved.setHealthRecords(dto.getHealthRecords());
        }
        
        // Save again with benefits and health records
        saved = memberService.saveMember(saved);
        
        return ResponseEntity.ok(toMemberDTO(saved));
    }

    @PutMapping("/members/{memberId}")
    public ResponseEntity<VillageMemberDTO> updateFamilyMember(@PathVariable Long memberId, @RequestBody VillageMemberDTO dto) {
        Optional<VillageMember> opt = memberService.getMemberById(memberId);
        if (!opt.isPresent()) {
            return ResponseEntity.notFound().build();
        }

        VillageMember member = opt.get();
        member.setName(dto.getName());
        member.setNic(dto.getNic());
        member.setGender(dto.getGender());
        member.setDateOfBirth(dto.getDateOfBirth());
        member.setAge(dto.getAge());
        member.setEducationalStatus(dto.getEducationalStatus());
        member.setOccupation(dto.getOccupation());
        member.setIsHeadOfHousehold(dto.getIsHeadOfHousehold() != null ? dto.getIsHeadOfHousehold() : false);
        member.setIsRegisteredVoter(dto.getIsRegisteredVoter() != null ? dto.getIsRegisteredVoter() : false);
        member.setAddress(dto.getAddress());
        member.setPhone(dto.getPhone());

        VillageMember updated = memberService.saveMember(member);
        return ResponseEntity.ok(toMemberDTO(updated));
    }

    @DeleteMapping("/members/{memberId}")
    public ResponseEntity<Void> deleteFamilyMember(@PathVariable Long memberId) {
        memberService.deleteMember(memberId);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{householdId}/house-details")
    public ResponseEntity<HouseDetailsDTO> saveHouseDetails(@PathVariable Long householdId, 
                                                             @RequestParam String roofType,
                                                             @RequestParam String floorType,
                                                             @RequestParam String wallType,
                                                             @RequestParam String overallCondition,
                                                             @RequestParam(required = false) Boolean hasDeeds,
                                                             @RequestParam(required = false) Boolean hasPermit,
                                                             @RequestParam(required = false) Boolean isUnauthorized,
                                                             @RequestParam(required = false) MultipartFile photo) {
        HouseDetails details = new HouseDetails();
        details.setRoofType(roofType);
        details.setFloorType(floorType);
        details.setWallType(wallType);
        details.setOverallCondition(overallCondition);
        details.setHasDeeds(hasDeeds);
        details.setHasPermit(hasPermit);
        details.setIsUnauthorized(isUnauthorized);

        if (photo != null && !photo.isEmpty()) {
            try {
                String filename = fileStorageService.store(photo, "house-photos");
                details.setPhotoPath(filename);
            } catch (Exception e) {
                return ResponseEntity.badRequest().build();
            }
        }

        HouseDetails saved = householdService.saveHouseDetails(householdId, details);
        if (saved != null) {
            return ResponseEntity.ok(toHouseDetailsDTO(saved));
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/{householdId}/house-details")
    public ResponseEntity<HouseDetailsDTO> getHouseDetails(@PathVariable Long householdId) {
        HouseDetails details = householdService.getHouseDetails(householdId);
        if (details != null) {
            return ResponseEntity.ok(toHouseDetailsDTO(details));
        }
        return ResponseEntity.notFound().build();
    }

    private HouseholdDTO toDTO(Household household) {
        HouseholdDTO dto = new HouseholdDTO();
        dto.setId(household.getId());
        dto.setHouseholdHeadNumber(household.getHouseholdHeadNumber());
        dto.setCreatedDate(household.getCreatedDate());
        dto.setSpecialNotes(household.getSpecialNotes());
        if (household.getFamilyMembers() != null) {
            dto.setFamilyMembers(household.getFamilyMembers().stream().map(this::toMemberDTO).collect(Collectors.toList()));
        }
        if (household.getHouseDetails() != null) {
            dto.setHouseDetails(toHouseDetailsDTO(household.getHouseDetails()));
        }
        return dto;
    }

    private VillageMemberDTO toMemberDTO(VillageMember member) {
        VillageMemberDTO dto = new VillageMemberDTO();
        dto.setId(member.getId());
        dto.setName(member.getName());
        dto.setNic(member.getNic());
        dto.setGender(member.getGender());
        dto.setAddress(member.getAddress());
        dto.setPhone(member.getPhone());
        dto.setDateOfBirth(member.getDateOfBirth());
        dto.setAge(member.getAge());
        dto.setEducationalStatus(member.getEducationalStatus());
        dto.setOccupation(member.getOccupation());
        dto.setIsHeadOfHousehold(member.getIsHeadOfHousehold());
        dto.setIsRegisteredVoter(member.getIsRegisteredVoter());
        dto.setBenefits(member.getBenefits());
        dto.setHealthRecords(member.getHealthRecords());
        if (member.getHousehold() != null) {
            dto.setHouseholdId(member.getHousehold().getId());
        }
        return dto;
    }

    private HouseDetailsDTO toHouseDetailsDTO(HouseDetails details) {
        HouseDetailsDTO dto = new HouseDetailsDTO();
        dto.setId(details.getId());
        dto.setRoofType(details.getRoofType());
        dto.setFloorType(details.getFloorType());
        dto.setWallType(details.getWallType());
        dto.setOverallCondition(details.getOverallCondition());
        dto.setPhotoPath(details.getPhotoPath());
        dto.setHasDeeds(details.getHasDeeds());
        dto.setHasPermit(details.getHasPermit());
        dto.setIsUnauthorized(details.getIsUnauthorized());
        return dto;
    }
}
