package com.campus.backend_gn.notice.controller;

import com.campus.backend_gn.notice.dto.NoticeDtos;
import com.campus.backend_gn.notice.service.NoticeService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notices")
public class NoticeController {

    private final NoticeService noticeService;

    public NoticeController(NoticeService noticeService) {
        this.noticeService = noticeService;
    }

    @GetMapping
    public ResponseEntity<List<NoticeDtos.NoticeResponse>> list() {
        return ResponseEntity.ok(noticeService.listAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<NoticeDtos.NoticeResponse> get(@PathVariable Long id) {
        return ResponseEntity.ok(noticeService.getById(id));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<NoticeDtos.NoticeResponse> create(
            @Valid @RequestBody NoticeDtos.CreateOrUpdateRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(noticeService.create(request));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<NoticeDtos.NoticeResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody NoticeDtos.CreateOrUpdateRequest request) {
        return ResponseEntity.ok(noticeService.update(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        noticeService.delete(id);
        return ResponseEntity.noContent().build();
    }
}


