package com.example.UMAI.service.impl;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import com.example.UMAI.service.interfaces.RestaurantService;
import com.example.UMAI.repository.RestaurantRepository;
import com.example.UMAI.model.entity.Restaurant;

@Service
@RequiredArgsConstructor
public class RestaurantServiceImpl implements RestaurantService {
    private final RestaurantRepository restaurantRepository;

    @Override
    public Restaurant saveRestaurant(Restaurant restaurant) {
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
}
