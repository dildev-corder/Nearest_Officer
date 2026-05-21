package com.campus.backend_gn.payment;

import org.springframework.beans.factory.annotation.Autowired;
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
@RequestMapping("/api/payment-proofs")
public class PaymentProofController {

    @Autowired
    private PaymentProofService paymentProofService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<PaymentProofDtos.PaymentProofResponse> uploadPaymentProof(
            @RequestParam("file") MultipartFile file,
            @RequestParam("transactionReference") String transactionReference,
            @RequestParam("description") String description) {
        
        try {
            PaymentProofDtos.UploadRequest request = new PaymentProofDtos.UploadRequest();
            request.setTransactionReference(transactionReference);
            request.setDescription(description);
            
            PaymentProofDtos.PaymentProofResponse response = 
                    paymentProofService.uploadPaymentProof(request, file);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (Exception e) {
            throw new RuntimeException("Failed to upload payment proof: " + e.getMessage(), e);
        }
    }

    @GetMapping("/me")
    public ResponseEntity<List<PaymentProofDtos.PaymentProofResponse>> getMyPaymentProofs() {
        return ResponseEntity.ok(paymentProofService.getMyPaymentProofs());
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<PaymentProofDtos.PaymentProofResponse>> getAllPaymentProofs() {
        return ResponseEntity.ok(paymentProofService.getAllPaymentProofs());
    }

    @PutMapping("/admin/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<PaymentProofDtos.PaymentProofResponse> updateStatus(
            @PathVariable Long id,
            @RequestBody PaymentProofDtos.AdminUpdateRequest request) {
        return ResponseEntity.ok(paymentProofService.updatePaymentProofStatus(id, request));
    }

    @GetMapping("/{id}/file")
    public ResponseEntity<Resource> downloadPaymentProof(@PathVariable Long id) throws IOException {
        PaymentProofDtos.FileResponse fileInfo = paymentProofService.getPaymentProofFileInfo(id);
        Resource resource = paymentProofService.loadPaymentProofFile(id);

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + fileInfo.getFileName() + "\"")
                .body(resource);
    }
}
