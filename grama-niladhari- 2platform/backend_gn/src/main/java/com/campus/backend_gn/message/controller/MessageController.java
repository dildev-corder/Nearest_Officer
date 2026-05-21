package com.campus.backend_gn.message.controller;

import com.campus.backend_gn.message.dto.MessageDtos;
import com.campus.backend_gn.message.service.MessageService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

    private final MessageService messageService;

    public MessageController(MessageService messageService) {
        this.messageService = messageService;
    }

    @PostMapping
    public ResponseEntity<MessageDtos.MessageResponse> send(
            @Valid @RequestBody MessageDtos.SendMessageRequest request) {
        return ResponseEntity.ok(messageService.sendMessage(request));
    }

    @GetMapping
    public ResponseEntity<List<MessageDtos.MessageResponse>> myMessages() {
        return ResponseEntity.ok(messageService.getMyMessages());
    }
}


