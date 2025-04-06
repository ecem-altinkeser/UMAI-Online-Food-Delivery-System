package com.example.UMAI.repository;

import com.example.UMAI.model.entity.Courier;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CourierRepository extends JpaRepository<Courier, Long> {
    Courier findByEmail(String email);
    Courier findById(long id);
    Courier findByFirstnameAndLastname(String firstname, String lastname);
    Courier findByVehicleType(String vehicleType);
}