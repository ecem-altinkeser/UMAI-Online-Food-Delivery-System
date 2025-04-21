package com.example.UMAI.repository;

import com.example.UMAI.model.entity.Courier;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.Optional;

public interface CourierRepository extends JpaRepository<Courier, Long> {
    // Custom query to check if an email exists in the courier table
    @Query("SELECT c FROM Courier c WHERE c.email = :email")
    Optional<Courier> checkEmail(@Param("email") String email);

    // Custom query to check if a courier with the given email and password exists
    @Query("SELECT c FROM Courier c WHERE c.email = :email AND c.password = :password")
    Optional<Courier> checkCourier(@Param("email") String email, @Param("password") String password);
    
    @Query("SELECT c FROM Courier c WHERE c.resetPasswordToken = :token")
    Optional<Courier> findByResetPasswordToken(@Param("token") String token);

    @Query("SELECT c FROM Courier c WHERE c.email = :email")
    Optional<Courier> findByEmail(@Param("email") String email);
}