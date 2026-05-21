package com.campus.backend_gn.dashboard.service;

import com.campus.backend_gn.appointment.repository.AppointmentRepository;
import com.campus.backend_gn.common.enums.CertificateRequestStatus;
import com.campus.backend_gn.dashboard.dto.AdminDashboardDto;
import com.campus.backend_gn.member.HouseholdRepository;
import com.campus.backend_gn.member.VillageMemberRepository;
import com.campus.backend_gn.request.repository.CertificateRequestRepository;
import com.campus.backend_gn.village.PublicInstitution;
import com.campus.backend_gn.village.PublicInstitutionRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.Period;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AdminDashboardService {

    private final CertificateRequestRepository certificateRequestRepository;
    private final AppointmentRepository appointmentRepository;
    private final HouseholdRepository householdRepository;
    private final VillageMemberRepository villageMemberRepository;
    private final PublicInstitutionRepository publicInstitutionRepository;

    public AdminDashboardService(CertificateRequestRepository certificateRequestRepository,
                                 AppointmentRepository appointmentRepository,
                                 HouseholdRepository householdRepository,
                                 VillageMemberRepository villageMemberRepository,
                                 PublicInstitutionRepository publicInstitutionRepository) {
        this.certificateRequestRepository = certificateRequestRepository;
        this.appointmentRepository = appointmentRepository;
        this.householdRepository = householdRepository;
        this.villageMemberRepository = villageMemberRepository;
        this.publicInstitutionRepository = publicInstitutionRepository;
    }

    public AdminDashboardDto getDashboard() {
        long totalRequests = certificateRequestRepository.count();
        long pendingRequests = certificateRequestRepository.countByStatus(CertificateRequestStatus.PENDING);
        long approvedRequests = certificateRequestRepository.countByStatus(CertificateRequestStatus.APPROVED);

        // Assumption: "Today's appointments" = appointments whose scheduledDate is today.
        long todaysAppointments = appointmentRepository.countByScheduledDate(LocalDate.now());

        // Calculate household and population statistics
        long totalHouseholds = householdRepository.count();
        long totalPopulation = villageMemberRepository.count();
        
        // Count by gender (safely handle null values)
        long malePopulation = 0;
        long femalePopulation = 0;
        try {
            malePopulation = villageMemberRepository.findAll().stream()
                    .filter(member -> member.getGender() != null && "Male".equalsIgnoreCase(member.getGender()))
                    .count();
            femalePopulation = villageMemberRepository.findAll().stream()
                    .filter(member -> member.getGender() != null && "Female".equalsIgnoreCase(member.getGender()))
                    .count();
        } catch (Exception e) {
            // Gender field might not exist in database yet
        }
        
        // Count registered voters (safely handle null values)
        long totalRegisteredVoters = 0;
        try {
            totalRegisteredVoters = villageMemberRepository.findAll().stream()
                    .filter(member -> member.getIsRegisteredVoter() != null && Boolean.TRUE.equals(member.getIsRegisteredVoter()))
                    .count();
        } catch (Exception e) {
            // isRegisteredVoter field might not exist in database yet
        }
        
        // Count children (age < 18) and children under 5
        LocalDate now = LocalDate.now();
        long totalChildren = villageMemberRepository.findAll().stream()
                .filter(member -> member.getDateOfBirth() != null)
                .filter(member -> {
                    try {
                        int age = Period.between(member.getDateOfBirth(), now).getYears();
                        return age < 18;
                    } catch (Exception e) {
                        return false;
                    }
                })
                .count();
        
        long childrenUnderFive = villageMemberRepository.findAll().stream()
                .filter(member -> member.getDateOfBirth() != null)
                .filter(member -> {
                    try {
                        int age = Period.between(member.getDateOfBirth(), now).getYears();
                        return age < 5;
                    } catch (Exception e) {
                        return false;
                    }
                })
                .count();
        
        // Count beneficiaries by type
        Map<String, Long> beneficiaryCounts = new HashMap<>();
        try {
            beneficiaryCounts.put("Aswesuma Assistance", countBeneficiariesByType("Aswesuma Assistance"));
            beneficiaryCounts.put("Public Assistance", countBeneficiariesByType("Public Assistance"));
            beneficiaryCounts.put("Elderly Assistance", countBeneficiariesByType("Elderly Assistance"));
            beneficiaryCounts.put("Disability Assistance", countBeneficiariesByType("Disability Assistance"));
            beneficiaryCounts.put("Other Assistance", countBeneficiariesByType("Other Assistance"));
        } catch (Exception e) {
            // If benefits can't be loaded, initialize with zeros
            beneficiaryCounts.put("Aswesuma Assistance", 0L);
            beneficiaryCounts.put("Public Assistance", 0L);
            beneficiaryCounts.put("Elderly Assistance", 0L);
            beneficiaryCounts.put("Disability Assistance", 0L);
            beneficiaryCounts.put("Other Assistance", 0L);
        }
        
        // Get all public institutions
        List<PublicInstitution> publicInstitutions = new java.util.ArrayList<>();
        try {
            publicInstitutions = publicInstitutionRepository.findAll();
        } catch (Exception e) {
            // Table might not exist yet, return empty list
        }

        return AdminDashboardDto.builder()
                .totalRequests(totalRequests)
                .pendingRequests(pendingRequests)
                .approvedRequests(approvedRequests)
                .todaysAppointments(todaysAppointments)
                .totalHouseholds(totalHouseholds)
                .totalPopulation(totalPopulation)
                .malePopulation(malePopulation)
                .femalePopulation(femalePopulation)
                .totalRegisteredVoters(totalRegisteredVoters)
                .totalChildren(totalChildren)
                .childrenUnderFive(childrenUnderFive)
                .beneficiaryCounts(beneficiaryCounts)
                .publicInstitutions(publicInstitutions)
                .build();
    }
    
    private long countBeneficiariesByType(String benefitType) {
        // Count unique members who have this specific benefit
        // Using eager fetch query to avoid lazy loading issues
        try {
            List<com.campus.backend_gn.member.VillageMember> allMembers = villageMemberRepository.findAllWithBenefits();
            return allMembers.stream()
                    .filter(member -> {
                        List<com.campus.backend_gn.member.MemberBenefit> memberBenefits = member.getBenefits();
                        return memberBenefits != null && !memberBenefits.isEmpty() &&
                                memberBenefits.stream()
                                        .anyMatch(benefit -> benefit.getBenefitName() != null && 
                                                benefit.getBenefitName().equalsIgnoreCase(benefitType));
                    })
                    .count();
        } catch (Exception e) {
            // Return 0 if there's any error
            return 0L;
        }
    }
}


