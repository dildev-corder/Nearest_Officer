package com.campus.backend_gn.dashboard.dto;

import com.campus.backend_gn.village.PublicInstitution;
import lombok.Builder;
import lombok.Data;

import java.util.List;
import java.util.Map;

@Data
@Builder
public class AdminDashboardDto {

    private long totalRequests;
    private long pendingRequests;
    private long approvedRequests;
    private long todaysAppointments;
    
    // Household & Population Statistics
    private long totalHouseholds;
    private long totalPopulation;
    private long malePopulation;
    private long femalePopulation;
    
    // Voter & Children Statistics
    private long totalRegisteredVoters;
    private long totalChildren;
    private long childrenUnderFive;
    
    // Beneficiary Statistics
    private Map<String, Long> beneficiaryCounts; // e.g., {"Elderly": 10, "Disability": 5, ...}
    
    // Public Institutions
    private List<PublicInstitution> publicInstitutions;
}



