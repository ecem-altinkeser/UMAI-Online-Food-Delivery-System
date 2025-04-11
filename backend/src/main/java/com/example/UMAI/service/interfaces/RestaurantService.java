package com.example.UMAI.service.interfaces;

import java.util.List;

import com.example.UMAI.model.entity.Restaurant;

public interface RestaurantService {
    Restaurant saveRestaurant(Restaurant restaurant);
    Restaurant findRestaurant(Long id);
    List<Restaurant> fetchAllRestaurants();
    boolean emailExists(String email);

}
