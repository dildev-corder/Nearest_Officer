package com.campus.backend_gn.security.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;
    private final boolean enabled;
    private final String fromAddress;

    public EmailService(
            JavaMailSender mailSender,
            @Value("${gn.mail.enabled:false}") boolean enabled,
            @Value("${gn.mail.from-address:no-reply@gn.local}") String fromAddress
    ) {
        this.mailSender = mailSender;
        this.enabled = enabled;
        this.fromAddress = fromAddress;
    }

    public boolean sendPasswordResetEmail(String toEmail, String resetToken) {
        if (!enabled || isBlank(toEmail)) {
            return false;
        }

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromAddress);
            message.setTo(toEmail);
            message.setSubject("GN Password Reset");
            // Keep message content aligned with SMS token delivery.
            message.setText("Your GN password reset code:\n" + resetToken);
            mailSender.send(message);
            return true;
        } catch (Exception ex) {
            log.warn("Failed to send password reset email to {}", toEmail, ex);
            return false;
        }
    }

    private boolean isBlank(String s) {
        return s == null || s.trim().isEmpty();
    }
}
