package com.example.UMAI.repository;

import com.example.UMAI.model.entity.Customer;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CustomerRepository extends JpaRepository<Customer, Long> {
    @Query("SELECT c FROM Customer c WHERE c.email = :email")
    Optional<Customer> checkEmail(@Param("email") String email);

    @Query("SELECT c FROM Customer c WHERE c.email = :email AND c.password = :password")
    Optional<Customer> checkCustomer(@Param("email") String email, @Param("password") String password);

    @Query("SELECT c FROM Customer c WHERE c.resetPasswordToken = :token")
    Optional<Customer> findByResetPasswordToken(@Param("token") String token);

    @Query("SELECT c FROM Customer c WHERE c.email = :email")
    Optional<Customer> findByEmail(@Param("email") String email);
}