package com.campus.backend_gn.appointment.dto;

import com.campus.backend_gn.appointment.entity.Appointment;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Data;

import java.time.Instant;
import java.time.LocalDate;

public class AppointmentDtos {

    @Data
    public static class CreateRequest {
        /**
         * Preferred date in ISO format (yyyy-MM-dd).
         */
        @NotBlank
        private String preferredDate;

        /**
         * Reason for the appointment.
         */
        private String reason;
    }

    @Data
    public static class AdminUpdateRequest {
        @NotNull
        private Appointment.Status status;

        /**
         * Optional scheduled date set by admin (yyyy-MM-dd).
         */
        private String scheduledDate;

        private String remarks;
    }

    @Data
    @Builder
    public static class AppointmentResponse {
        @NotNull
        private Long id;

        @NotNull
        private LocalDate preferredDate;

        private String reason;

        private LocalDate scheduledDate;

        @NotNull
        private Appointment.Status status;

        private String remarks;

        private Instant createdAt;
    }
}


