package com.campus.backend_gn.security.service;

import com.twilio.Twilio;
import com.twilio.rest.api.v2010.account.Message;
import com.twilio.type.PhoneNumber;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class SmsService {
    private final boolean enabled;
    private final String accountSid;
    private final String authToken;
    private final String fromNumber;
    private final String countryCode;

    public SmsService(
            @Value("${twilio.enabled:false}") boolean enabled,
            @Value("${twilio.account-sid:}") String accountSid,
            @Value("${twilio.auth-token:}") String authToken,
            @Value("${twilio.from-number:}") String fromNumber,
            @Value("${gn.sms.country-code:+94}") String countryCode
    ) {
        this.enabled = enabled;
        this.accountSid = accountSid;
        this.authToken = authToken;
        this.fromNumber = fromNumber;
        this.countryCode = countryCode;
    }

    public boolean sendSms(String toPhone, String body) {
        if (!enabled || isBlank(accountSid) || isBlank(authToken) || isBlank(fromNumber)) {
            return false;
        }
        try {
            Twilio.init(accountSid, authToken);
            String to = normalize(toPhone);
            Message.creator(new PhoneNumber(to), new PhoneNumber(fromNumber), body).create();
            return true;
        } catch (Exception ex) {
            // You may log the exception here
            return false;
        }
    }

    private String normalize(String phone) {
        if (phone == null) return countryCode;
        String p = phone.trim();
        if (p.startsWith("+")) return p;
        p = p.replaceAll("[^0-9]", "");
        if (p.startsWith("0")) p = p.substring(1);
        return countryCode + p;
    }

    private boolean isBlank(String s) {
        return s == null || s.trim().isEmpty();
    }
}
