package com.campus.backend_gn.security.controller;

import com.campus.backend_gn.security.dto.AuthDtos;
import com.campus.backend_gn.security.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthDtos.AuthResponse> registerCitizen(@Valid @RequestBody AuthDtos.RegisterRequest request) {
        AuthDtos.AuthResponse response = authService.registerCitizen(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthDtos.AuthResponse> login(@Valid @RequestBody AuthDtos.LoginRequest request) {
        AuthDtos.AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/profile")
    public ResponseEntity<AuthDtos.AuthResponse> updateProfile(
            @Valid @RequestBody AuthDtos.ProfileUpdateRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {

        AuthDtos.AuthResponse updated =
                authService.updateCurrentUserProfile(userDetails.getUsername(), request);
        return ResponseEntity.ok(updated);
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<AuthDtos.ForgotPasswordResponse> forgotPassword(
            @Valid @RequestBody AuthDtos.ForgotPasswordRequest request) {
        AuthDtos.ForgotPasswordResponse response = authService.forgotPassword(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/reset-password")
    public ResponseEntity<AuthDtos.AuthResponse> resetPassword(
            @Valid @RequestBody AuthDtos.ResetPasswordRequest request) {
        AuthDtos.AuthResponse response = authService.resetPassword(request);
        return ResponseEntity.ok(response);
    }

}


