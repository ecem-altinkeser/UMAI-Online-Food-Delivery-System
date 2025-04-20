package com.example.UMAI.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.example.UMAI.service.interfaces.CourierService;
import com.example.UMAI.service.interfaces.RestaurantService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5174", "http://localhost:5173"})
public class AdminController {
 
    private final RestaurantService restaurantService;
    private final CourierService courierService;

    @PutMapping("/restaurant/{id}/approve")
    public ResponseEntity<?> approveRestaurant(@PathVariable Long id) {
        restaurantService.updateStatus(id, "registered");
        return ResponseEntity.ok("Restaurant registered.");
    }

    @PutMapping("/restaurant/{id}/reject")
    public ResponseEntity<?> rejectRestaurant(@PathVariable Long id) {
        restaurantService.updateStatus(id, "rejected");
        return ResponseEntity.ok("Restaurant rejected.");
    }

    @PutMapping("/courier/{id}/approve")
    public ResponseEntity<?> approveCourier(@PathVariable Long id) {
        courierService.updateStatus(id, "registered");
        return ResponseEntity.ok("Courier registered.");
    }

    @PutMapping("/courier/{id}/reject")
    public ResponseEntity<?> rejectCourier(@PathVariable Long id) {
        courierService.updateStatus(id, "rejected");
        return ResponseEntity.ok("Courier rejected.");
    }
}