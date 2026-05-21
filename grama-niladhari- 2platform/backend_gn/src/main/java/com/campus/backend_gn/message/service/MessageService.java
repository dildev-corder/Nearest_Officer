package com.campus.backend_gn.message.service;

import com.campus.backend_gn.common.enums.UserRole;
import com.campus.backend_gn.message.dto.MessageDtos;
import com.campus.backend_gn.message.entity.Message;
import com.campus.backend_gn.message.repository.MessageRepository;
import com.campus.backend_gn.user.entity.User;
import com.campus.backend_gn.user.repository.UserRepository;
import com.campus.backend_gn.user.service.CurrentUserService;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class MessageService {

    private final MessageRepository messageRepository;
    private final UserRepository userRepository;
    private final CurrentUserService currentUserService;

    public MessageService(MessageRepository messageRepository,
                          UserRepository userRepository,
                          CurrentUserService currentUserService) {
        this.messageRepository = messageRepository;
        this.userRepository = userRepository;
        this.currentUserService = currentUserService;
    }

    @Transactional
    public MessageDtos.MessageResponse sendMessage(MessageDtos.SendMessageRequest dto) {
        User current = currentUserService.getCurrentUser();

        User recipient;
        Message parent = null;

        if (dto.getInReplyToId() != null) {
            parent = messageRepository.findById(dto.getInReplyToId())
                    .orElseThrow(() -> new IllegalArgumentException("Parent message not found"));

            if (!parent.getSender().getId().equals(current.getId())
                    && !parent.getRecipient().getId().equals(current.getId())) {
                throw new IllegalArgumentException("Cannot reply to a message that does not involve current user");
            }

            // Reply goes to the other participant in the conversation
            recipient = parent.getSender().getId().equals(current.getId())
                    ? parent.getRecipient()
                    : parent.getSender();
        } else {
            if (current.getRole() == UserRole.CITIZEN) {
                // Citizen sends to first admin
                Optional<User> adminOpt = userRepository.findByRole(UserRole.ADMIN).stream().findFirst();
                recipient = adminOpt.orElseThrow(() -> new IllegalArgumentException("No admin user configured"));
            } else {
                throw new IllegalArgumentException("Admin must reply to existing messages");
            }
        }

        Message message = Message.builder()
                .sender(current)
                .recipient(recipient)
                .inReplyTo(parent)
                .subject(dto.getSubject())
                .content(dto.getContent())
                .build();

        message = messageRepository.save(message);
        return toResponse(message);
    }

    public List<MessageDtos.MessageResponse> getMyMessages() {
        User current = currentUserService.getCurrentUser();
        List<Message> messages = messageRepository.findBySenderOrRecipientOrderByCreatedAtDesc(current, current);
        // ensure sorted descending
        return messages.stream()
                .sorted(Comparator.comparing(Message::getCreatedAt).reversed())
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    private MessageDtos.MessageResponse toResponse(Message m) {
        return MessageDtos.MessageResponse.builder()
                .id(m.getId())
                .senderId(m.getSender().getId())
                .senderEmail(m.getSender().getEmail())
                .recipientId(m.getRecipient().getId())
                .recipientEmail(m.getRecipient().getEmail())
                .inReplyToId(m.getInReplyTo() != null ? m.getInReplyTo().getId() : null)
                .subject(m.getSubject())
                .content(m.getContent())
                .createdAt(m.getCreatedAt())
                .build();
    }
}


