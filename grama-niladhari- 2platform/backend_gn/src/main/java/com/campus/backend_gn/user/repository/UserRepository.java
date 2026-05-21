package com.campus.backend_gn.user.repository;

import com.campus.backend_gn.common.enums.UserRole;
import com.campus.backend_gn.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    boolean existsByNic(String nic);

    Optional<User> findByPhone(String phone);

    List<User> findByRole(UserRole role);
}


