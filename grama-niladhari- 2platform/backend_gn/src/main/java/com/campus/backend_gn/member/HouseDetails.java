package com.campus.backend_gn.member;

import jakarta.persistence.*;

@Entity
public class HouseDetails {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String roofType;
    private String floorType;
    private String wallType;
    private String overallCondition;
    
    @Column(columnDefinition = "TEXT")
    private String photoPath;

    private Boolean hasDeeds;
    private Boolean hasPermit;
    private Boolean isUnauthorized;

    @OneToOne
    @JoinColumn(name = "household_id", nullable = false)
    private Household household;

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getRoofType() { return roofType; }
    public void setRoofType(String roofType) { this.roofType = roofType; }

    public String getFloorType() { return floorType; }
    public void setFloorType(String floorType) { this.floorType = floorType; }

    public String getWallType() { return wallType; }
    public void setWallType(String wallType) { this.wallType = wallType; }

    public String getOverallCondition() { return overallCondition; }
    public void setOverallCondition(String overallCondition) { this.overallCondition = overallCondition; }

    public String getPhotoPath() { return photoPath; }
    public void setPhotoPath(String photoPath) { this.photoPath = photoPath; }

    public Boolean getHasDeeds() { return hasDeeds; }
    public void setHasDeeds(Boolean hasDeeds) { this.hasDeeds = hasDeeds; }

    public Boolean getHasPermit() { return hasPermit; }
    public void setHasPermit(Boolean hasPermit) { this.hasPermit = hasPermit; }

    public Boolean getIsUnauthorized() { return isUnauthorized; }
    public void setIsUnauthorized(Boolean isUnauthorized) { this.isUnauthorized = isUnauthorized; }

    public Household getHousehold() { return household; }
    public void setHousehold(Household household) { this.household = household; }
}
