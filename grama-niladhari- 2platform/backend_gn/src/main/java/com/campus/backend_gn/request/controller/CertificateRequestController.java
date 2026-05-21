package com.campus.backend_gn.request.controller;

import com.campus.backend_gn.request.dto.CertificateRequestDtos;
import com.campus.backend_gn.request.service.CertificateRequestService;
import jakarta.validation.Valid;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/certificate-requests")
public class CertificateRequestController {

    private final CertificateRequestService certificateRequestService;

    public CertificateRequestController(CertificateRequestService certificateRequestService) {
        this.certificateRequestService = certificateRequestService;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<CertificateRequestDtos.CertificateRequestResponse> createRequest(
            @RequestPart("data") @Valid CertificateRequestDtos.CreateRequest request,
            @RequestPart(name = "documents", required = false) List<MultipartFile> documents) throws Exception {

        CertificateRequestDtos.CertificateRequestResponse response =
                certificateRequestService.createRequest(request, documents);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/me")
    public ResponseEntity<List<CertificateRequestDtos.CertificateRequestResponse>> getMyRequests() {
        return ResponseEntity.ok(certificateRequestService.getMyRequests());
    }

    @GetMapping("/{id}")
    public ResponseEntity<CertificateRequestDtos.CertificateRequestResponse> getMyRequest(@PathVariable Long id) {
        return ResponseEntity.ok(certificateRequestService.getRequestForCurrentUser(id));
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<CertificateRequestDtos.CertificateRequestResponse>> getAll() {
        return ResponseEntity.ok(certificateRequestService.getAllRequests());
    }

    @PutMapping("/admin/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CertificateRequestDtos.CertificateRequestResponse> updateStatus(
            @PathVariable Long id,
            @RequestBody @Valid CertificateRequestDtos.UpdateStatusRequest request) {
        return ResponseEntity.ok(certificateRequestService.updateStatus(id, request));
    }

    @PostMapping(value = "/admin/{id}/approved-certificate", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CertificateRequestDtos.CertificateRequestResponse> uploadApprovedCertificate(
            @PathVariable Long id,
            @RequestPart("file") MultipartFile file) throws Exception {
        return ResponseEntity.ok(certificateRequestService.uploadApprovedCertificate(id, file));
    }

    @GetMapping("/{id}/approved-certificate")
    public ResponseEntity<Resource> downloadApprovedCertificate(@PathVariable Long id) throws IOException {
        Resource resource = certificateRequestService.loadApprovedCertificate(id);
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"certificate-" + id + ".pdf\"")
                .body(resource);
    }

    @GetMapping("/{requestId}/documents/{documentId}")
    public ResponseEntity<Resource> downloadDocument(
            @PathVariable Long requestId,
            @PathVariable Long documentId) throws IOException {
        Resource resource = certificateRequestService.loadDocument(requestId, documentId);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"document-" + documentId + "\"")
                .body(resource);
    }
}


