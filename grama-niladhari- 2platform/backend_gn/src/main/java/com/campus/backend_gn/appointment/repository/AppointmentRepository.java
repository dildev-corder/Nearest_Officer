package com.campus.backend_gn.appointment.repository;

import com.campus.backend_gn.appointment.entity.Appointment;
import com.campus.backend_gn.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    List<Appointment> findByCitizenOrderByPreferredDateDesc(User citizen);

    long countByScheduledDate(LocalDate date);
}


