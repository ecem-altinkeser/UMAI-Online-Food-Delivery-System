package com.example.UMAI.service.interfaces;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import com.example.UMAI.model.entity.Restaurant;

public interface RestaurantService {
    Restaurant saveRestaurant(Restaurant restaurant);
    Restaurant findRestaurant(Long id);
    List<Restaurant> fetchAllRestaurants();
    boolean emailExists(String email);
    Optional<Restaurant> loginRestaurant(String email, String password);
    void updateStatus(Long id, String status);
    void createPasswordResetToken(String email, String token, Instant expiresAt);
    public Optional<Restaurant> getByResetToken(String token);
    public void clearPasswordResetToken(Restaurant c);
    Restaurant updateRestaurant(Restaurant restaurant);
    void deleteRestaurant(Long id);
}