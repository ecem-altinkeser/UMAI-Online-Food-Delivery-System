package com.example.UMAI.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import com.example.UMAI.service.interfaces.RestaurantService;

import java.util.ArrayList;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import com.example.UMAI.model.entity.Restaurant;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("/api/restaurant")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5174", "http://localhost:5173"})
public class RestaurantController {
    private final RestaurantService restaurantService;

    @GetMapping("/all")
    public ResponseEntity<List<Restaurant>> getRestaurants() {
        List<Restaurant> restaurants = restaurantService.fetchAllRestaurants();
        List<Restaurant> registeredRestaurants = new ArrayList<>();
        for (Restaurant rest : restaurants) {
            if (rest.getStatus().equals("registered")) {
                registeredRestaurants.add(rest);
            }
        }
        return new ResponseEntity<>(registeredRestaurants, HttpStatus.OK);
    }

    @GetMapping("/all/{id}")
    public ResponseEntity<Restaurant> getRestaurantById(@PathVariable Long id) {
        Restaurant restaurant = restaurantService.findRestaurant(id);
        if (restaurant != null) {
            return new ResponseEntity<>(restaurant, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    //updates restaurant information
    @GetMapping("/update")
    public ResponseEntity<?> updateRestaurant(@RequestBody Restaurant restaurant) {
        Restaurant existingRestaurant = restaurantService.findRestaurant(restaurant.getId());
        if (existingRestaurant != null) {
            if (restaurant.getFirstname() != null) {
                existingRestaurant.setFirstname(restaurant.getFirstname());
            }
            if (restaurant.getLastname() != null) {
                existingRestaurant.setLastname(restaurant.getLastname());
            }
            if (restaurant.getAddress() != null) {
                existingRestaurant.setAddress(restaurant.getAddress());
            }
            if (restaurant.getPhoneNumber() != null) {
                existingRestaurant.setPhoneNumber(restaurant.getPhoneNumber());
            }
            if (restaurant.getEmail() != null) {
                existingRestaurant.setEmail(restaurant.getEmail());
            }
            restaurantService.saveRestaurant(existingRestaurant);
            return ResponseEntity.ok(existingRestaurant);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Restaurant not found");
        }
    }
    
}
