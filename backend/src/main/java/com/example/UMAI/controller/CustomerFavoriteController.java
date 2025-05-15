package com.example.UMAI.controller;

import java.util.ArrayList;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.example.UMAI.model.entity.CustomerFavorite;
import com.example.UMAI.model.entity.Restaurant;
import com.example.UMAI.service.interfaces.CustomerFavoriteService;
import com.example.UMAI.service.interfaces.RestaurantService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/customer-favorite")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5174", "http://localhost:5173"})
public class CustomerFavoriteController {
       
    private final CustomerFavoriteService customerFavoriteService;
    private final RestaurantService restaurantService;

    @GetMapping("/{customerId}/favorites")
    public ResponseEntity<?> getUserFavorites(@PathVariable Long customerId) {
        List<CustomerFavorite> favorites = customerFavoriteService.getCustomerFavoriteRestaurants(customerId).get();
        List<Restaurant> restaurants = new ArrayList<>();
        if (favorites.size() != 0) {
            for (CustomerFavorite cFavorite : favorites) {
                if (cFavorite.getCustomerId() == customerId) {
                    Restaurant restaurant = restaurantService.findRestaurant(cFavorite.getRestaurantId());
                    if (!restaurant.getIsBanned() && restaurant.getStatus().equals("registered")) {
                        restaurants.add(restaurant);
                    }
                }
            }    
        }
        return ResponseEntity.ok(restaurants);
    }

    @PostMapping("/{customerId}/add-favorites/{restaurantId}")
    public ResponseEntity<?> addFavorite(@PathVariable Long customerId, @PathVariable Long restaurantId) {
        customerFavoriteService.addCustomFavorite(customerId, restaurantId);
        return ResponseEntity.ok("Favorite record is added.");
    }   

    @DeleteMapping("/{customerId}/remove-favorite/{restaurantId}")
    public ResponseEntity<?> removeFavorite(@PathVariable Long customerId, @PathVariable Long restaurantId) {
        customerFavoriteService.deleteCustomerFavorite(customerId, restaurantId);
        return ResponseEntity.noContent().build();
    }
}