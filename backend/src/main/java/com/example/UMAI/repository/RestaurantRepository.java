package com.example.UMAI.repository;

import com.example.UMAI.model.entity.Restaurant;
import java.util.Optional;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {
    // Custom query to check if an email exists in the restaurant table
    @Query("SELECT r FROM Restaurant r WHERE r.email = :email")
    Optional<Restaurant> checkEmail(@Param("email") String email);

    // Custom query to check if a restaurant with the given email and password exists
    @Query("SELECT r FROM Restaurant r WHERE r.email = :email AND r.password = :password")
    Optional<Restaurant> checkRestaurant(@Param("email") String email, @Param("password") String password);

    @Query("SELECT c FROM Restaurant c WHERE c.resetPasswordToken = :token")
    Optional<Restaurant> findByResetPasswordToken(@Param("token") String token);

    @Query("SELECT c FROM Restaurant c WHERE c.email = :email")
    Optional<Restaurant> findByEmail(@Param("email") String email);
}

