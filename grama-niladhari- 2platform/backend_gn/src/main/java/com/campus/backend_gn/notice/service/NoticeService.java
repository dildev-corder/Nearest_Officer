package com.campus.backend_gn.notice.service;

import com.campus.backend_gn.notice.dto.NoticeDtos;
import com.campus.backend_gn.notice.entity.Notice;
import com.campus.backend_gn.notice.repository.NoticeRepository;
import com.campus.backend_gn.user.entity.User;
import com.campus.backend_gn.user.service.CurrentUserService;
import jakarta.transaction.Transactional;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class NoticeService {

    private final NoticeRepository noticeRepository;
    private final CurrentUserService currentUserService;

    public NoticeService(NoticeRepository noticeRepository,
                         CurrentUserService currentUserService) {
        this.noticeRepository = noticeRepository;
        this.currentUserService = currentUserService;
    }

    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public NoticeDtos.NoticeResponse create(NoticeDtos.CreateOrUpdateRequest dto) {
        User admin = currentUserService.getCurrentUser();
        Notice notice = Notice.builder()
                .title(dto.getTitle())
                .content(dto.getContent())
                .createdByAdmin(admin)
                .build();
        notice = noticeRepository.save(notice);
        return toResponse(notice);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public NoticeDtos.NoticeResponse update(Long id, NoticeDtos.CreateOrUpdateRequest dto) {
        Notice notice = noticeRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Notice not found"));
        notice.setTitle(dto.getTitle());
        notice.setContent(dto.getContent());
        notice = noticeRepository.save(notice);
        return toResponse(notice);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public void delete(Long id) {
        if (!noticeRepository.existsById(id)) {
            throw new IllegalArgumentException("Notice not found");
        }
        noticeRepository.deleteById(id);
    }

    public List<NoticeDtos.NoticeResponse> listAll() {
        return noticeRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public NoticeDtos.NoticeResponse getById(Long id) {
        Notice notice = noticeRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Notice not found"));
        return toResponse(notice);
    }

    private NoticeDtos.NoticeResponse toResponse(Notice notice) {
        return NoticeDtos.NoticeResponse.builder()
                .id(notice.getId())
                .title(notice.getTitle())
                .content(notice.getContent())
                .createdByAdminId(notice.getCreatedByAdmin().getId())
                .createdByAdminEmail(notice.getCreatedByAdmin().getEmail())
                .createdAt(notice.getCreatedAt())
                .updatedAt(notice.getUpdatedAt())
                .build();
    }
}


