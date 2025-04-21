package com.example.UMAI.repository;

import com.example.UMAI.model.entity.Admin;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface AdminRepository extends JpaRepository<Admin, Long> {
    @Query("SELECT a FROM Admin a WHERE a.email = :email")
    Optional<Admin> checkEmail(@Param("email") String email);

    @Query("SELECT a FROM Admin a WHERE a.email = :email AND a.password = :password")
    Optional<Admin> checkAdmin(@Param("email") String email, @Param("password") String password);
}