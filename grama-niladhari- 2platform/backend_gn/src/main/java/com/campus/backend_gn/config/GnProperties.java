package com.campus.backend_gn.config;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Data
@Component
@ConfigurationProperties(prefix = "gn")
public class GnProperties {

    private Files files = new Files();
    private Security security = new Security();
    private Admin admin = new Admin();
    private Sms sms = new Sms();

    @Data
    public static class Files {
        private String baseLocation;
    }

    @Data
    public static class Security {
        private Jwt jwt = new Jwt();

        @Data
        public static class Jwt {
            private String secret;
            private Long expirationMs;
        }
    }

    @Data
    public static class Admin {
        private String email;
        private String password;
        private String phone;
        private String nic;
        private String address;
    }

    @Data
    public static class Sms {
        private String countryCode;
    }
}
