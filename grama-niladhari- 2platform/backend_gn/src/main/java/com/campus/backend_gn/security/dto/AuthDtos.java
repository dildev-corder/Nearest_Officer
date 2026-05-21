package com.campus.backend_gn.security.dto;

import com.campus.backend_gn.common.enums.UserRole;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Builder;
import lombok.Data;

public class AuthDtos {

    @Data
    public static class RegisterRequest {
        @NotBlank
        @Email
        private String email;

        @NotBlank
        @Size(min = 6, max = 100)
        private String password;

        @NotBlank
        @Size(min = 9, max = 20)
        private String phone;

        @NotBlank
        @Size(min = 10, max = 20)
        private String nic;

        @NotBlank
        @Size(min = 5, max = 255)
        private String address;
    }

    @Data
    public static class LoginRequest {
        @NotBlank
        @Email
        private String email;

        @NotBlank
        private String password;
    }

    @Data
    @Builder
    public static class AuthResponse {
        @NotBlank
        private String token;

        @NotNull
        private Long userId;

        @NotBlank
        private String email;

        @NotNull
        private UserRole role;

        @NotBlank
        private String nic;

        @NotBlank
        private String phone;

        @NotBlank
        private String address;
    }

    @Data
    public static class ProfileUpdateRequest {
        @NotBlank
        @Size(min = 9, max = 20)
        private String phone;

        @NotBlank
        @Size(min = 5, max = 255)
        private String address;
    }

    @Data
    public static class ForgotPasswordRequest {
        @NotBlank
        @Email
        private String email;

        @NotBlank
        @Size(min = 9, max = 20)
        private String phone;

        // Optional channel selector from UI: "email" or "phone".
        // If absent, backend falls back to legacy SMS-first behavior.
        private String resetMethod;
    }

    @Data
    @Builder
    public static class ForgotPasswordResponse {
        @NotBlank
        private String message;

        @NotBlank
        private String resetMethod;

        @NotBlank
        private String maskedEmail;

        @NotBlank
        private String maskedPhone;
    }

    @Data
    public static class ResetPasswordRequest {
        @NotBlank
        @Email
        private String email;

        @NotBlank
        private String resetToken;

        @NotBlank
        @Size(min = 6, max = 100)
        private String newPassword;
    }
}


