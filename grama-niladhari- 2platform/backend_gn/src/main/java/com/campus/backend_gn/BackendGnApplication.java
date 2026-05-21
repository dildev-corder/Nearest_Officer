package com.campus.backend_gn;

import com.campus.backend_gn.common.enums.UserRole;
import com.campus.backend_gn.user.entity.User;
import com.campus.backend_gn.user.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class BackendGnApplication {

    public static void main(String[] args) {
        SpringApplication.run(BackendGnApplication.class, args);
    }

    /**
     * Seed a default admin user on application startup if none exists.
     */
    @Bean
    public CommandLineRunner seedAdminUser(
            UserRepository userRepository,
            org.springframework.security.crypto.password.PasswordEncoder passwordEncoder,
            @Value("${gn.admin.email:admin@example.com}") String adminEmail,
            @Value("${gn.admin.password:Admin@123}") String adminPassword,
            @Value("${gn.admin.phone:0710000000}") String adminPhone,
            @Value("${gn.admin.nic:000000000V}") String adminNic,
            @Value("${gn.admin.address:Admin Address}") String adminAddress
    ) {
        return args -> {
            boolean adminExists = !userRepository.findByRole(UserRole.ADMIN).isEmpty();
            if (adminExists) {
                return;
            }

            // Avoid conflict if an account already uses the configured admin email or NIC
            if (userRepository.existsByEmail(adminEmail) || userRepository.existsByNic(adminNic)) {
                return;
            }

            User admin = User.builder()
                    .email(adminEmail)
                    .passwordHash(passwordEncoder.encode(adminPassword))
                    .phone(adminPhone)
                    .nic(adminNic)
                    .address(adminAddress)
                    .role(UserRole.ADMIN)
                    .build();

            userRepository.save(admin);
        };
    }

}
