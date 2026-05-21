package com.campus.backend_gn.config;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Data
@Component
@ConfigurationProperties(prefix = "twilio")
public class TwilioProperties {
    private Boolean enabled;
    private String accountSid;
    private String authToken;
    private String fromNumber;
}
