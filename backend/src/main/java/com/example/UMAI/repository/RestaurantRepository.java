package com.example.UMAI.repository;

import com.example.UMAI.model.entity.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {
    Restaurant findByEmail(String email);
    Restaurant findById(long id);
    Restaurant findByRestaurantName(String restaurantName);
    Restaurant findByFirstnameAndLastname(String firstname, String lastname);
}

