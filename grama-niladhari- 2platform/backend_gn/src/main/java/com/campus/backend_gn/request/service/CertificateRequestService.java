package com.campus.backend_gn.request.service;

import com.campus.backend_gn.common.enums.CertificateRequestStatus;
import com.campus.backend_gn.files.FileStorageService;
import com.campus.backend_gn.request.dto.CertificateRequestDtos;
import com.campus.backend_gn.request.entity.CertificateRequest;
import com.campus.backend_gn.request.entity.RequestDocument;
import com.campus.backend_gn.request.repository.CertificateRequestRepository;
import com.campus.backend_gn.request.repository.RequestDocumentRepository;
import com.campus.backend_gn.user.entity.User;
import com.campus.backend_gn.user.service.CurrentUserService;
import jakarta.transaction.Transactional;
import org.springframework.core.io.Resource;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CertificateRequestService {

    private final CertificateRequestRepository certificateRequestRepository;
    private final RequestDocumentRepository requestDocumentRepository;
    private final CurrentUserService currentUserService;
    private final FileStorageService fileStorageService;

    public CertificateRequestService(CertificateRequestRepository certificateRequestRepository,
                                     RequestDocumentRepository requestDocumentRepository,
                                     CurrentUserService currentUserService,
                                     FileStorageService fileStorageService) {
        this.certificateRequestRepository = certificateRequestRepository;
        this.requestDocumentRepository = requestDocumentRepository;
        this.currentUserService = currentUserService;
        this.fileStorageService = fileStorageService;
    }

    @Transactional
    public CertificateRequestDtos.CertificateRequestResponse createRequest(
            CertificateRequestDtos.CreateRequest dto,
            List<MultipartFile> documents) throws IOException {

        User citizen = currentUserService.getCurrentUser();

        CertificateRequest request = CertificateRequest.builder()
                .citizen(citizen)
                .type(dto.getType())
                .otherTypeDescription(dto.getOtherTypeDescription())
                .status(CertificateRequestStatus.PENDING)
                .build();

        request = certificateRequestRepository.save(request);

        if (documents != null) {
            if (request.getDocuments() == null) {
                request.setDocuments(new java.util.ArrayList<>());
            }
            for (MultipartFile file : documents) {
                String path = fileStorageService.store(file, "request-documents");
                RequestDocument doc = RequestDocument.builder()
                        .certificateRequest(request)
                        .originalFileName(file.getOriginalFilename())
                        .storedPath(path)
                        .contentType(file.getContentType())
                        .build();
                requestDocumentRepository.save(doc);
                request.getDocuments().add(doc);
            }
        }

        return toResponse(request);
    }

    public List<CertificateRequestDtos.CertificateRequestResponse> getMyRequests() {
        User citizen = currentUserService.getCurrentUser();
        return certificateRequestRepository.findByCitizenOrderByCreatedAtDesc(citizen)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @PreAuthorize("hasRole('ADMIN')")
    public List<CertificateRequestDtos.CertificateRequestResponse> getAllRequests() {
        return certificateRequestRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public CertificateRequestDtos.CertificateRequestResponse getRequestForCurrentUser(Long id) {
        User user = currentUserService.getCurrentUser();
        CertificateRequest request = certificateRequestRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Request not found"));

        if (!request.getCitizen().getId().equals(user.getId())) {
            throw new IllegalArgumentException("Access denied");
        }
        return toResponse(request);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public CertificateRequestDtos.CertificateRequestResponse updateStatus(Long id, CertificateRequestDtos.UpdateStatusRequest dto) {
        CertificateRequest request = certificateRequestRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Request not found"));
        request.setStatus(dto.getStatus());
        request.setRemarks(dto.getRemarks());
        request = certificateRequestRepository.save(request);
        return toResponse(request);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public CertificateRequestDtos.CertificateRequestResponse uploadApprovedCertificate(Long id, MultipartFile file) throws IOException {
        if (file.isEmpty()) {
            throw new IllegalArgumentException("Approved certificate file is required");
        }
        CertificateRequest request = certificateRequestRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Request not found"));

        String path = fileStorageService.store(file, "approved-certificates");
        request.setApprovedCertificatePath(path);
        request.setApprovedCertificateOriginalName(file.getOriginalFilename());
        request.setStatus(CertificateRequestStatus.APPROVED);

        request = certificateRequestRepository.save(request);
        return toResponse(request);
    }

    public Resource loadApprovedCertificate(Long id) throws IOException {
        CertificateRequest request = certificateRequestRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Request not found"));

        if (request.getApprovedCertificatePath() == null) {
            throw new IllegalArgumentException("No approved certificate for this request");
        }
        return fileStorageService.loadAsResource(request.getApprovedCertificatePath());
    }

    public Resource loadDocument(Long requestId, Long documentId) throws IOException {
        User user = currentUserService.getCurrentUser();
        CertificateRequest request = certificateRequestRepository.findById(requestId)
                .orElseThrow(() -> new IllegalArgumentException("Request not found"));

        boolean isOwner = request.getCitizen().getId().equals(user.getId());
        boolean isAdmin = user.getRole().name().equals("ADMIN");
        if (!isOwner && !isAdmin) {
            throw new IllegalArgumentException("Access denied");
        }

        RequestDocument doc = requestDocumentRepository.findById(documentId)
                .orElseThrow(() -> new IllegalArgumentException("Document not found"));
        if (!doc.getCertificateRequest().getId().equals(request.getId())) {
            throw new IllegalArgumentException("Document does not belong to this request");
        }
        return fileStorageService.loadAsResource(doc.getStoredPath());
    }

    private CertificateRequestDtos.CertificateRequestResponse toResponse(CertificateRequest request) {
        List<CertificateRequestDtos.DocumentInfo> docs = request.getDocuments() == null ? List.of() :
                request.getDocuments().stream()
                        .map(d -> CertificateRequestDtos.DocumentInfo.builder()
                                .id(d.getId())
                                .originalFileName(d.getOriginalFileName())
                                .build())
                        .collect(Collectors.toList());

        return CertificateRequestDtos.CertificateRequestResponse.builder()
                .id(request.getId())
                .type(request.getType())
                .otherTypeDescription(request.getOtherTypeDescription())
                .status(request.getStatus())
                .remarks(request.getRemarks())
                .hasApprovedCertificate(request.getApprovedCertificatePath() != null)
                .createdAt(request.getCreatedAt())
                .documents(docs)
                .build();
    }
}


