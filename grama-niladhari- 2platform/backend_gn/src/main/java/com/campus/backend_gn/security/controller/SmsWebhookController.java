package com.campus.backend_gn.security.controller;

import com.campus.backend_gn.common.enums.UserRole;
import com.campus.backend_gn.message.entity.Message;
import com.campus.backend_gn.message.repository.MessageRepository;
import com.campus.backend_gn.user.entity.User;
import com.campus.backend_gn.user.repository.UserRepository;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.List;

@RestController
@RequestMapping("/api/webhooks/sms")
public class SmsWebhookController {
    private static final Logger logger = LoggerFactory.getLogger(SmsWebhookController.class);

    private final MessageRepository messageRepository;
    private final UserRepository userRepository;

    public SmsWebhookController(MessageRepository messageRepository, UserRepository userRepository) {
        this.messageRepository = messageRepository;
        this.userRepository = userRepository;
    }

    /**
     * Webhook endpoint to receive incoming SMS from Twilio
     * Configure this URL in your Twilio console: https://www.twilio.com/console/phone-numbers
     * Webhook URL: https://your-domain/api/webhooks/sms/receive
     */
    @PostMapping("/receive")
    public ResponseEntity<String> receiveSms(
            @RequestParam(value = "From") String from,
            @RequestParam(value = "To") String to,
            @RequestParam(value = "Body") String body,
            @RequestParam(value = "MessageSid", required = false) String messageSid
    ) {
        try {
            logger.info("Received SMS from: {}, to: {}, body: {}, messageSid: {}", from, to, body, messageSid);
            
            // Normalize the phone number (remove country code if present)
            String normalizedFrom = normalizePhoneNumber(from);
            
            // Find the sender by phone number
            User sender = userRepository.findByPhone(normalizedFrom)
                    .orElse(null);
            
            if (sender == null) {
                logger.warn("No user found with phone number: {}", normalizedFrom);
                return ResponseEntity.ok(buildTwimlResponse("User not registered. Please contact the Grama Niladhari office."));
            }
            
            // Find the admin user (recipient)
            List<User> admins = userRepository.findByRole(UserRole.ADMIN);
            if (admins.isEmpty()) {
                logger.error("No admin user found to receive the SMS");
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                        .body(buildTwimlResponse("System error. Please try again later."));
            }
            User admin = admins.get(0);
            
            // Save the incoming SMS as a message
            Message message = Message.builder()
                    .sender(sender)
                    .recipient(admin)
                    .subject("SMS from " + sender.getEmail())
                    .content(body)
                    .build();
            
            messageRepository.save(message);
            logger.info("SMS saved as message from user {} to admin {}", sender.getEmail(), admin.getEmail());
            
            // Return TwiML response with acknowledgment
            return ResponseEntity.ok(buildTwimlResponse("Thank you! Your message has been received by the Grama Niladhari office."));
            
        } catch (Exception e) {
            logger.error("Error processing incoming SMS: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(buildTwimlResponse("Error processing your message. Please try again."));
        }
    }
    
    /**
     * Normalize phone number by removing country code prefix
     * Converts +94756404100 to 0756404100
     */
    private String normalizePhoneNumber(String phoneNumber) {
        if (phoneNumber == null) {
            return null;
        }
        
        // Remove any spaces or special characters except +
        String cleaned = phoneNumber.replaceAll("[^0-9+]", "");
        
        // If starts with +94 (Sri Lanka), replace with 0
        if (cleaned.startsWith("+94")) {
            return "0" + cleaned.substring(3);
        }
        
        // If starts with 94 (without +), replace with 0
        if (cleaned.startsWith("94") && cleaned.length() > 10) {
            return "0" + cleaned.substring(2);
        }
        
        return cleaned;
    }
    
    /**
     * Build a TwiML response with an SMS reply
     */
    private String buildTwimlResponse(String message) {
        return String.format(
            "<?xml version=\"1.0\" encoding=\"UTF-8\"?><Response><Message>%s</Message></Response>",
            escapeXml(message)
        );
    }
    
    /**
     * Escape special XML characters
     */
    private String escapeXml(String text) {
        if (text == null) {
            return "";
        }
        return text.replace("&", "&amp;")
                   .replace("<", "&lt;")
                   .replace(">", "&gt;")
                   .replace("\"", "&quot;")
                   .replace("'", "&apos;");
    }
}
