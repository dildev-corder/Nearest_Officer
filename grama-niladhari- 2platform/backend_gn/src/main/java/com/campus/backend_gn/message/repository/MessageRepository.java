package com.campus.backend_gn.message.repository;

import com.campus.backend_gn.message.entity.Message;
import com.campus.backend_gn.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MessageRepository extends JpaRepository<Message, Long> {

    List<Message> findBySenderOrRecipientOrderByCreatedAtDesc(User sender, User recipient);
}


