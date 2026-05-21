package com.campus.backend_gn.request.dto;

import com.campus.backend_gn.common.enums.CertificateRequestStatus;
import com.campus.backend_gn.common.enums.CertificateRequestType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Data;

import java.time.Instant;
import java.util.List;

public class CertificateRequestDtos {

    @Data
    public static class CreateRequest {
        @NotNull
        private CertificateRequestType type;

        /**
         * Required only when type == OTHER.
         */
        private String otherTypeDescription;
    }

    @Data
    @Builder
    public static class DocumentInfo {
        @NotNull
        private Long id;

        @NotBlank
        private String originalFileName;
    }

    @Data
    @Builder
    public static class CertificateRequestResponse {
        @NotNull
        private Long id;

        @NotNull
        private CertificateRequestType type;

        private String otherTypeDescription;

        @NotNull
        private CertificateRequestStatus status;

        private String remarks;

        private boolean hasApprovedCertificate;

        private Instant createdAt;

        private List<DocumentInfo> documents;
    }

    @Data
    public static class UpdateStatusRequest {
        @NotNull
        private CertificateRequestStatus status;

        private String remarks;
    }
}


