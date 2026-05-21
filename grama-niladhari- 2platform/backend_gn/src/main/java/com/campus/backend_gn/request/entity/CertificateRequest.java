package com.campus.backend_gn.request.entity;

import com.campus.backend_gn.common.enums.CertificateRequestStatus;
import com.campus.backend_gn.common.enums.CertificateRequestType;
import com.campus.backend_gn.user.entity.User;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Builder.Default;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "certificate_requests")
public class CertificateRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "citizen_id", nullable = false)
    private User citizen;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private CertificateRequestType type;

    /**
     * For OTHER type, this holds the custom description.
     */
    @Column(length = 255)
    private String otherTypeDescription;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private CertificateRequestStatus status;

    @Column(length = 500)
    private String remarks;

    /**
     * Path to approved certificate PDF file, if uploaded by admin.
     */
    @Column(length = 500)
    private String approvedCertificatePath;

    @Column(length = 255)
    private String approvedCertificateOriginalName;

    @OneToMany(mappedBy = "certificateRequest", cascade = CascadeType.ALL, orphanRemoval = true)
    @Default
    private List<RequestDocument> documents = new ArrayList<>();

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    @Column(nullable = false)
    private Instant updatedAt;
}


