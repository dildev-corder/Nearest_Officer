package com.campus.backend_gn.appointment.controller;

import com.campus.backend_gn.appointment.dto.AppointmentDtos;
import com.campus.backend_gn.appointment.service.AppointmentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    @PostMapping
    public ResponseEntity<AppointmentDtos.AppointmentResponse> create(
            @Valid @RequestBody AppointmentDtos.CreateRequest request) {
        AppointmentDtos.AppointmentResponse response = appointmentService.createAppointment(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/me")
    public ResponseEntity<List<AppointmentDtos.AppointmentResponse>> myAppointments() {
        return ResponseEntity.ok(appointmentService.getMyAppointments());
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<AppointmentDtos.AppointmentResponse>> allAppointments() {
        return ResponseEntity.ok(appointmentService.getAllAppointments());
    }

    @PutMapping("/admin/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<AppointmentDtos.AppointmentResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody AppointmentDtos.AdminUpdateRequest request) {
        return ResponseEntity.ok(appointmentService.updateAppointment(id, request));
    }
}


