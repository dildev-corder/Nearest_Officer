package com.campus.backend_gn.security.service;

import com.campus.backend_gn.common.enums.UserRole;
import com.campus.backend_gn.common.exception.FieldValidationException;
import com.campus.backend_gn.security.dto.AuthDtos;
import com.campus.backend_gn.security.jwt.JwtService;
import com.campus.backend_gn.user.entity.User;
import com.campus.backend_gn.user.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final SmsService smsService;
    private final EmailService emailService;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService,
                       AuthenticationManager authenticationManager,
                       SmsService smsService,
                       EmailService emailService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
        this.smsService = smsService;
        this.emailService = emailService;
    }

    @Transactional
    public AuthDtos.AuthResponse registerCitizen(AuthDtos.RegisterRequest request) {
        java.util.Map<String, String> errors = new java.util.HashMap<>();
        if (userRepository.existsByEmail(request.getEmail())) {
            errors.put("email", "Email is already in use");
        }
        if (userRepository.existsByNic(request.getNic())) {
            errors.put("nic", "NIC is already in use");
        }
        if (!errors.isEmpty()) {
            throw new FieldValidationException(errors);
        }

        User user = User.builder()
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .nic(request.getNic())
                .address(request.getAddress())
                .role(UserRole.CITIZEN)
                .build();

        user = userRepository.save(user);
        String token = jwtService.generateToken(user);
        return toAuthResponse(user, token);
    }

    public AuthDtos.AuthResponse login(AuthDtos.LoginRequest request) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getEmail(),
                            request.getPassword()
                    )
            );
            SecurityContextHolder.getContext().setAuthentication(authentication);
        } catch (Exception ex) {
            throw new BadCredentialsException("Invalid email or password");
        }

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadCredentialsException("Invalid email or password"));

        String token = jwtService.generateToken(user);
        return toAuthResponse(user, token);
    }

    @Transactional
    public AuthDtos.AuthResponse updateCurrentUserProfile(String email, AuthDtos.ProfileUpdateRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        user.setPhone(request.getPhone());
        user.setAddress(request.getAddress());

        user = userRepository.save(user);
        String token = jwtService.generateToken(user);
        return toAuthResponse(user, token);
    }

    @Transactional
    public AuthDtos.ForgotPasswordResponse forgotPassword(AuthDtos.ForgotPasswordRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Email not found in our system"));

        // Verify phone matches
        if (!user.getPhone().equals(request.getPhone())) {
            throw new IllegalArgumentException("Phone number does not match the account");
        }

        // Generate reset token (you can use a temporary token service)
        String resetToken = jwtService.generateToken(user);

        // Normalize method from UI. Backward compatibility: default to SMS ("phone").
        String requestedMethod = normalizeResetMethod(request.getResetMethod());

        // Reuse the same token content for all channels.
        String msg = "Your GN password reset code:\n" + resetToken;
        boolean smsSent = true;
        boolean emailSent = true;

        if ("phone".equals(requestedMethod)) {
            // Keep existing SMS behavior unchanged for SMS method.
            smsSent = smsService.sendSms(user.getPhone(), msg);
            System.out.println("SMS sent: " + smsSent + " to " + user.getPhone());
            if (!smsSent) {
                throw new IllegalStateException("Failed to send SMS with reset code. Please try again.");
            }
        } else if ("email".equals(requestedMethod)) {
            emailSent = emailService.sendPasswordResetEmail(user.getEmail(), resetToken);
            System.out.println("Reset email sent: " + emailSent + " to " + user.getEmail());
            if (!emailSent) {
                throw new IllegalStateException("Failed to send reset code by email. Please try again.");
            }
        } else if ("email-phone".equals(requestedMethod)) {
            // Optional combined mode: try both; SMS remains mandatory, email is best-effort.
            smsSent = smsService.sendSms(user.getPhone(), msg);
            System.out.println("SMS sent: " + smsSent + " to " + user.getPhone());
            if (!smsSent) {
                throw new IllegalStateException("Failed to send SMS with reset code. Please try again.");
            }
            emailSent = emailService.sendPasswordResetEmail(user.getEmail(), resetToken);
            System.out.println("Reset email sent: " + emailSent + " to " + user.getEmail());
        } else {
            throw new IllegalArgumentException("Unsupported reset method");
        }

        return AuthDtos.ForgotPasswordResponse.builder()
                .message("Password reset token sent successfully")
                .resetMethod(requestedMethod)
                .maskedEmail(maskEmail(request.getEmail()))
                .maskedPhone(maskPhone(request.getPhone()))
                .build();
    }

    private String normalizeResetMethod(String resetMethod) {
        if (resetMethod == null || resetMethod.trim().isEmpty()) {
            return "phone";
        }
        String normalized = resetMethod.trim().toLowerCase();
        if ("sms".equals(normalized)) {
            return "phone";
        }
        if ("both".equals(normalized)) {
            return "email-phone";
        }
        return normalized;
    }

    @Transactional
    public AuthDtos.AuthResponse resetPassword(AuthDtos.ResetPasswordRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        boolean valid;
        try {
            valid = jwtService.isTokenValid(request.getResetToken(), user.getEmail());
        } catch (Exception ex) {
            valid = false;
        }

        if (!valid) {
            throw new IllegalArgumentException("Invalid or expired reset token");
        }

        user.setPasswordHash(passwordEncoder.encode(request.getNewPassword()));
        user = userRepository.save(user);

        String token = jwtService.generateToken(user);
        return toAuthResponse(user, token);
    }

    private String maskEmail(String email) {
        int atIndex = email.indexOf('@');
        if (atIndex <= 2) return email;
        return email.substring(0, 2) + "****" + email.substring(atIndex);
    }

    private String maskPhone(String phone) {
        if (phone.length() <= 4) return phone;
        return "****" + phone.substring(phone.length() - 4);
    }

    private AuthDtos.AuthResponse toAuthResponse(User user, String token) {
        return AuthDtos.AuthResponse.builder()
                .token(token)
                .userId(user.getId())
                .email(user.getEmail())
                .role(user.getRole())
                .nic(user.getNic())
                .phone(user.getPhone())
                .address(user.getAddress())
                .build();
    }
}


