package com.campus.backend_gn.notice.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Builder;
import lombok.Data;

import java.time.Instant;

public class NoticeDtos {

    @Data
    public static class CreateOrUpdateRequest {
        @NotBlank
        private String title;

        @NotBlank
        private String content;
    }

    @Data
    @Builder
    public static class NoticeResponse {
        private Long id;
        private String title;
        private String content;
        private Long createdByAdminId;
        private String createdByAdminEmail;
        private Instant createdAt;
        private Instant updatedAt;
    }
}


