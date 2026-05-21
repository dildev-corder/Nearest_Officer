package com.campus.backend_gn.land;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import com.campus.backend_gn.member.VillageMember;

@Entity
public class Land {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private double area;

    @Enumerated(EnumType.STRING)
    private LandCategory category;

    @JsonIgnoreProperties({"lands", "benefits", "healthRecords"})
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "member_id")
    private VillageMember member;

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public double getArea() { return area; }
    public void setArea(double area) { this.area = area; }
    public LandCategory getCategory() { return category; }
    public void setCategory(LandCategory category) { this.category = category; }
    public VillageMember getMember() { return member; }
    public void setMember(VillageMember member) { this.member = member; }
}
