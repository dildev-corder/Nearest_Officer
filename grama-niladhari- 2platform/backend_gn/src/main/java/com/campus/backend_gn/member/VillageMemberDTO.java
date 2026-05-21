package com.campus.backend_gn.member;

import java.time.LocalDate;
import java.util.List;

public class VillageMemberDTO {
    public Long id;
    public String name;
    public String nic;
    public String address;
    public String phone;
    public LocalDate dateOfBirth;
    public Integer age;
    public String gender;
    public Boolean isRegisteredVoter;
    public String educationalStatus;
    public String occupation;
    public Boolean isHeadOfHousehold;
    public Long householdId;
    public List<MemberBenefit> benefits;
    public List<MemberHealth> healthRecords;
    public List<Object> lands;

    public VillageMemberDTO() {}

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

    public Long getHouseholdId() { return householdId; }
    public void setHouseholdId(Long householdId) { this.householdId = householdId; }

    public List<MemberBenefit> getBenefits() { return benefits; }
    public void setBenefits(List<MemberBenefit> benefits) { this.benefits = benefits; }

    public List<MemberHealth> getHealthRecords() { return healthRecords; }
    public void setHealthRecords(List<MemberHealth> healthRecords) { this.healthRecords = healthRecords; }

    public List<Object> getLands() { return lands; }
    public void setLands(List<Object> lands) { this.lands = lands; }
}
