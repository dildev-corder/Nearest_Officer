package com.campus.backend_gn.village;

import jakarta.persistence.*;

@Entity
public class PublicInstitution {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;
    
    private String type; // e.g., "School", "Hospital", "Police Station", "Post Office", etc.
    
    private String address;
    
    private String contactNumber;
    
    @Column(columnDefinition = "TEXT")
    private String description;

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    
    public String getContactNumber() { return contactNumber; }
    public void setContactNumber(String contactNumber) { this.contactNumber = contactNumber; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
