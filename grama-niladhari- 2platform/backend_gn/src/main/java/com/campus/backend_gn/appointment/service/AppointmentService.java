package com.campus.backend_gn.appointment.service;

import com.campus.backend_gn.appointment.dto.AppointmentDtos;
import com.campus.backend_gn.appointment.entity.Appointment;
import com.campus.backend_gn.appointment.repository.AppointmentRepository;
import com.campus.backend_gn.user.entity.User;
import com.campus.backend_gn.user.service.CurrentUserService;
import jakarta.transaction.Transactional;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final CurrentUserService currentUserService;

    public AppointmentService(AppointmentRepository appointmentRepository,
                              CurrentUserService currentUserService) {
        this.appointmentRepository = appointmentRepository;
        this.currentUserService = currentUserService;
    }

    @Transactional
    public AppointmentDtos.AppointmentResponse createAppointment(AppointmentDtos.CreateRequest dto) {
        User citizen = currentUserService.getCurrentUser();
        LocalDate preferred = LocalDate.parse(dto.getPreferredDate());

        Appointment appointment = Appointment.builder()
                .citizen(citizen)
                .preferredDate(preferred)
                .reason(dto.getReason())
                .status(Appointment.Status.PENDING)
                .build();

        appointment = appointmentRepository.save(appointment);
        return toResponse(appointment);
    }

    public List<AppointmentDtos.AppointmentResponse> getMyAppointments() {
        User citizen = currentUserService.getCurrentUser();
        return appointmentRepository.findByCitizenOrderByPreferredDateDesc(citizen)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @PreAuthorize("hasRole('ADMIN')")
    public List<AppointmentDtos.AppointmentResponse> getAllAppointments() {
        return appointmentRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public AppointmentDtos.AppointmentResponse updateAppointment(Long id, AppointmentDtos.AdminUpdateRequest dto) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Appointment not found"));

        appointment.setStatus(dto.getStatus());
        if (dto.getScheduledDate() != null && !dto.getScheduledDate().isBlank()) {
            appointment.setScheduledDate(LocalDate.parse(dto.getScheduledDate()));
        }
        appointment.setRemarks(dto.getRemarks());

        appointment = appointmentRepository.save(appointment);
        return toResponse(appointment);
    }

    private AppointmentDtos.AppointmentResponse toResponse(Appointment appointment) {
        return AppointmentDtos.AppointmentResponse.builder()
                .id(appointment.getId())
                .preferredDate(appointment.getPreferredDate())
                .reason(appointment.getReason())
                .scheduledDate(appointment.getScheduledDate())
                .status(appointment.getStatus())
                .remarks(appointment.getRemarks())
                .createdAt(appointment.getCreatedAt())
                .build();
    }
}


