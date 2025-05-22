package com.example.UMAI.service.impl;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import com.example.UMAI.service.interfaces.RestaurantService;
import com.example.UMAI.repository.RestaurantRepository;
import com.example.UMAI.model.entity.Restaurant;
import java.util.concurrent.ThreadLocalRandom;

@Service
@RequiredArgsConstructor
public class RestaurantServiceImpl implements RestaurantService {
    private final RestaurantRepository restaurantRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public Restaurant saveRestaurant(Restaurant restaurant) {
        restaurant.setStatus("pending");
        double rating = ThreadLocalRandom.current().nextInt(30, 51) / 10.0;
        restaurant.setRating(rating);
        restaurant.setPassword(passwordEncoder.encode(restaurant.getPassword()));
        return restaurantRepository.save(restaurant);
    }

    @Override
    public Restaurant updateRestaurant(Restaurant restaurant) {
        return restaurantRepository.save(restaurant);
    }

    @Override
    public Restaurant findRestaurant(Long id) {
        return restaurantRepository.findById(id).orElse(null);
    }

    @Override
    public List<Restaurant> fetchAllRestaurants() {
        return restaurantRepository.findAll();
    }

    @Override
    public boolean emailExists(String email) {
        return restaurantRepository.checkEmail(email).isPresent();
    }

    @Override
    public Optional<Restaurant> loginRestaurant(String email, String password) {
        return restaurantRepository.checkRestaurant(email, password);
    }

    @Override
    public void updateStatus(Long id, String status) {
        Restaurant restaurant = this.findRestaurant(id);
        restaurant.setStatus(status);
        restaurantRepository.save(restaurant);
    }

    @Override
    public void createPasswordResetToken(String email, String token, Instant expiresAt) {
        Restaurant c = restaurantRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("No restaurant"));
        c.setResetPasswordToken(token);
        c.setResetPasswordExpiresAt(expiresAt);
        restaurantRepository.save(c);
    }

    @Override
    public Optional<Restaurant> getByResetToken(String token) {
        return restaurantRepository.findByResetPasswordToken(token)
                .filter(c -> c.getResetPasswordExpiresAt().isAfter(Instant.now()));
    }

    @Override
    public void clearPasswordResetToken(Restaurant c) {
        c.setResetPasswordToken(null);
        c.setResetPasswordExpiresAt(null);
        restaurantRepository.save(c);
    }

    @Override
    public void deleteRestaurant(Long id) {
        restaurantRepository.deleteById(id);
    }

    @Override
    public UserDetails loadUserByEmail(String email) {
        return restaurantRepository.findByEmail(email)
        .orElseThrow(() -> new UsernameNotFoundException("Restaurant not found with email: " + email));
    }

    @Override
    public Optional<Restaurant> findByEmail(String email) {
        return restaurantRepository.findByEmail(email);
    }

}