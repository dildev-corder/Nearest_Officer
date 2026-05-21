package com.campus.backend_gn.member;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.List;

@Entity
public class VillageMember {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String nic;
    private String address;
    private String phone;
    
    private LocalDate dateOfBirth;
    private Integer age;
    private String gender;
    private Boolean isRegisteredVoter;
    private String educationalStatus;
    private String occupation;
    private Boolean isHeadOfHousehold;

    @ManyToOne
    @JoinColumn(name = "household_id", nullable = true)
    private Household household;

    @OneToMany(mappedBy = "member", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<MemberBenefit> benefits;

    @OneToMany(mappedBy = "member", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<MemberHealth> healthRecords;

    @OneToMany(mappedBy = "member", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<com.campus.backend_gn.land.Land> lands;

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getNic() { return nic; }
    public void setNic(String nic) { this.nic = nic; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    
    public LocalDate getDateOfBirth() { return dateOfBirth; }
    public void setDateOfBirth(LocalDate dateOfBirth) { this.dateOfBirth = dateOfBirth; }
    public Integer getAge() { return age; }
    public void setAge(Integer age) { this.age = age; }
    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }
    public Boolean getIsRegisteredVoter() { return isRegisteredVoter; }
    public void setIsRegisteredVoter(Boolean isRegisteredVoter) { this.isRegisteredVoter = isRegisteredVoter; }
    public String getEducationalStatus() { return educationalStatus; }
    public void setEducationalStatus(String educationalStatus) { this.educationalStatus = educationalStatus; }
    public String getOccupation() { return occupation; }
    public void setOccupation(String occupation) { this.occupation = occupation; }
    public Boolean getIsHeadOfHousehold() { return isHeadOfHousehold; }
    public void setIsHeadOfHousehold(Boolean isHeadOfHousehold) { this.isHeadOfHousehold = isHeadOfHousehold; }
    
    public Household getHousehold() { return household; }
    public void setHousehold(Household household) { this.household = household; }
    
    public List<MemberBenefit> getBenefits() { return benefits; }
    public void setBenefits(List<MemberBenefit> benefits) { this.benefits = benefits; }
    public List<MemberHealth> getHealthRecords() { return healthRecords; }
    public void setHealthRecords(List<MemberHealth> healthRecords) { this.healthRecords = healthRecords; }
    public List<com.campus.backend_gn.land.Land> getLands() { return lands; }
    public void setLands(List<com.campus.backend_gn.land.Land> lands) { this.lands = lands; }
}