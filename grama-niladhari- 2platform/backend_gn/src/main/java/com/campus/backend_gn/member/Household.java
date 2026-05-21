package com.campus.backend_gn.member;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
public class Household {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String householdHeadNumber;

    @Column(nullable = false)
    private LocalDateTime createdDate;

    @Column(columnDefinition = "TEXT")
    private String specialNotes;

    @OneToMany(mappedBy = "household", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<VillageMember> familyMembers;

    @OneToOne(mappedBy = "household", cascade = CascadeType.ALL, orphanRemoval = true)
    private HouseDetails houseDetails;

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getHouseholdHeadNumber() { return householdHeadNumber; }
    public void setHouseholdHeadNumber(String householdHeadNumber) { this.householdHeadNumber = householdHeadNumber; }

    public LocalDateTime getCreatedDate() { return createdDate; }
    public void setCreatedDate(LocalDateTime createdDate) { this.createdDate = createdDate; }

    public String getSpecialNotes() { return specialNotes; }
    public void setSpecialNotes(String specialNotes) { this.specialNotes = specialNotes; }

    public List<VillageMember> getFamilyMembers() { return familyMembers; }
    public void setFamilyMembers(List<VillageMember> familyMembers) { this.familyMembers = familyMembers; }

    public HouseDetails getHouseDetails() { return houseDetails; }
    public void setHouseDetails(HouseDetails houseDetails) { this.houseDetails = houseDetails; }
}
