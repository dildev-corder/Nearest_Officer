package com.campus.backend_gn.payment;

import lombok.Builder;
import lombok.Data;

import java.time.Instant;

public class PaymentProofDtos {

    @Data
    public static class UploadRequest {
        private String transactionReference;
        private String description;
    }

    @Data
    @Builder
    public static class PaymentProofResponse {
        private Long id;
        private String transactionReference;
        private String description;
        private PaymentProof.Status status;
        private String adminRemarks;
        private String originalFileName;
        private Instant createdAt;
    }

    @Data
    public static class AdminUpdateRequest {
        private PaymentProof.Status status;
        private String adminRemarks;
    }

    @Data
    @Builder
    public static class FileResponse {
        private String fileName;
        private Long fileSize;
    }
}
