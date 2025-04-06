package com.example.UMAI.repository;

import com.example.UMAI.model.entity.Admin;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AdminRepository extends JpaRepository<Admin, Long> {
    Admin findByEmail(String email);
    Admin findById(long id);
    Admin findByFirstnameAndLastname(String firstname, String lastname);
}