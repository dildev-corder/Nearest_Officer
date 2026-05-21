package com.campus.backend_gn.payment;

import com.campus.backend_gn.user.service.CurrentUserService;
import com.campus.backend_gn.files.FileStorageService;
import com.campus.backend_gn.user.entity.User;
import com.campus.backend_gn.user.repository.UserRepository;
import com.campus.backend_gn.common.enums.UserRole;
import com.campus.backend_gn.message.entity.Message;
import com.campus.backend_gn.message.repository.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PaymentProofService {

    @Autowired
    private PaymentProofRepository paymentProofRepository;

    @Autowired
    private CurrentUserService currentUserService;

    @Autowired
    private FileStorageService fileStorageService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MessageRepository messageRepository;

    @Transactional
    public PaymentProofDtos.PaymentProofResponse uploadPaymentProof(
            PaymentProofDtos.UploadRequest dto,
            MultipartFile file) throws IOException {
        
        if (file.isEmpty()) {
            throw new IllegalArgumentException("Payment proof file is required");
        }

        User citizen = currentUserService.getCurrentUser();
        String path = fileStorageService.store(file, "payment-proofs");

        PaymentProof paymentProof = PaymentProof.builder()
                .citizen(citizen)
                .filePath(path)
                .originalFileName(file.getOriginalFilename())
                .transactionReference(dto.getTransactionReference())
                .description(dto.getDescription())
                .status(PaymentProof.Status.PENDING)
                .build();

        paymentProof = paymentProofRepository.save(paymentProof);

        // Send notification to all GS officers (ADMIN users)
        sendPaymentProofNotificationToAdmins(citizen, paymentProof);

        return toResponse(paymentProof);
    }

    private void sendPaymentProofNotificationToAdmins(User citizen, PaymentProof paymentProof) {
        try {
            List<User> admins = userRepository.findByRole(UserRole.ADMIN);
            String subject = "Payment Proof Submitted";
            String content = "Citizen " + citizen.getEmail() + " has submitted a payment proof.\n" +
                    "Transaction Reference: " + paymentProof.getTransactionReference() + "\n" +
                    "Description: " + paymentProof.getDescription() + "\n" +
                    "File: " + paymentProof.getOriginalFileName();

            for (User admin : admins) {
                Message notification = Message.builder()
                        .sender(citizen)
                        .recipient(admin)
                        .subject(subject)
                        .content(content)
                        .build();
                messageRepository.save(notification);
            }
        } catch (Exception e) {
            // Log error but don't fail the upload
            System.err.println("Failed to send payment proof notification: " + e.getMessage());
        }
    }

    public List<PaymentProofDtos.PaymentProofResponse> getMyPaymentProofs() {
        User citizen = currentUserService.getCurrentUser();
        return paymentProofRepository.findByCitizenOrderByCreatedAtDesc(citizen)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @PreAuthorize("hasRole('ADMIN')")
    public List<PaymentProofDtos.PaymentProofResponse> getAllPaymentProofs() {
        return paymentProofRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public PaymentProofDtos.PaymentProofResponse updatePaymentProofStatus(
            Long id,
            PaymentProofDtos.AdminUpdateRequest dto) {
        
        PaymentProof paymentProof = paymentProofRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Payment proof not found"));
        
        paymentProof.setStatus(dto.getStatus());
        paymentProof.setAdminRemarks(dto.getAdminRemarks());
        
        paymentProof = paymentProofRepository.save(paymentProof);
        return toResponse(paymentProof);
    }

    public Resource loadPaymentProofFile(Long id) throws IOException {
        User user = currentUserService.getCurrentUser();
        PaymentProof paymentProof = paymentProofRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Payment proof not found"));

        boolean isOwner = paymentProof.getCitizen().getId().equals(user.getId());
        boolean isAdmin = user.getRole().name().equals("ADMIN");
        
        if (!isOwner && !isAdmin) {
            throw new IllegalArgumentException("Access denied");
        }

        return fileStorageService.loadAsResource(paymentProof.getFilePath());
    }

    public PaymentProofDtos.FileResponse getPaymentProofFileInfo(Long id) {
        User user = currentUserService.getCurrentUser();
        PaymentProof paymentProof = paymentProofRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Payment proof not found"));

        boolean isOwner = paymentProof.getCitizen().getId().equals(user.getId());
        boolean isAdmin = user.getRole().name().equals("ADMIN");
        
        if (!isOwner && !isAdmin) {
            throw new IllegalArgumentException("Access denied");
        }

        return PaymentProofDtos.FileResponse.builder()
                .fileName(paymentProof.getOriginalFileName())
                .fileSize(0L) // Will be calculated when file is retrieved
                .build();
    }

    private PaymentProofDtos.PaymentProofResponse toResponse(PaymentProof paymentProof) {
        return PaymentProofDtos.PaymentProofResponse.builder()
                .id(paymentProof.getId())
                .transactionReference(paymentProof.getTransactionReference())
                .description(paymentProof.getDescription())
                .status(paymentProof.getStatus())
                .adminRemarks(paymentProof.getAdminRemarks())
                .originalFileName(paymentProof.getOriginalFileName())
                .createdAt(paymentProof.getCreatedAt())
                .build();
    }
}
