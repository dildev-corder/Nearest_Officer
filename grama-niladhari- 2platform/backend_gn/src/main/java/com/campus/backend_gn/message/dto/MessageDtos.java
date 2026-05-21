package com.campus.backend_gn.message.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Builder;
import lombok.Data;

import java.time.Instant;

public class MessageDtos {

    @Data
    public static class SendMessageRequest {
        @NotBlank
        private String subject;

        @NotBlank
        private String content;

        /**
         * Optional parent message id when replying.
         */
        private Long inReplyToId;
    }

    @Data
    @Builder
    public static class MessageResponse {
        private Long id;
        private Long senderId;
        private String senderEmail;
        private Long recipientId;
        private String recipientEmail;
        private Long inReplyToId;
        private String subject;
        private String content;
        private Instant createdAt;
    }
}


