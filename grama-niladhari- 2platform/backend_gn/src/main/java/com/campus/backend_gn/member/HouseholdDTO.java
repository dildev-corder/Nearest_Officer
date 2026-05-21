package com.campus.backend_gn.member;

import java.time.LocalDateTime;
import java.util.List;

public class HouseholdDTO {
    public Long id;
    public String householdHeadNumber;
    public LocalDateTime createdDate;
    public String specialNotes;
    public List<VillageMemberDTO> familyMembers;
    public HouseDetailsDTO houseDetails;

    public HouseholdDTO() {}

    public HouseholdDTO(Long id, String householdHeadNumber, LocalDateTime createdDate, String specialNotes) {
        this.id = id;
        this.householdHeadNumber = householdHeadNumber;
        this.createdDate = createdDate;
        this.specialNotes = specialNotes;
    }

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getHouseholdHeadNumber() { return householdHeadNumber; }
    public void setHouseholdHeadNumber(String householdHeadNumber) { this.householdHeadNumber = householdHeadNumber; }

    public LocalDateTime getCreatedDate() { return createdDate; }
    public void setCreatedDate(LocalDateTime createdDate) { this.createdDate = createdDate; }

    public String getSpecialNotes() { return specialNotes; }
    public void setSpecialNotes(String specialNotes) { this.specialNotes = specialNotes; }

    public List<VillageMemberDTO> getFamilyMembers() { return familyMembers; }
    public void setFamilyMembers(List<VillageMemberDTO> familyMembers) { this.familyMembers = familyMembers; }

    public HouseDetailsDTO getHouseDetails() { return houseDetails; }
    public void setHouseDetails(HouseDetailsDTO houseDetails) { this.houseDetails = houseDetails; }
}
