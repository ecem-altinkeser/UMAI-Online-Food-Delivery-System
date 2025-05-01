package com.example.UMAI.controller;

import java.util.ArrayList;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.example.UMAI.model.entity.Courier;
import com.example.UMAI.model.entity.Customer;
import com.example.UMAI.model.entity.Discount;
import com.example.UMAI.model.entity.Restaurant;
import com.example.UMAI.service.interfaces.CourierService;
import com.example.UMAI.service.interfaces.CustomerService;
import com.example.UMAI.service.interfaces.DiscountService;
import com.example.UMAI.service.interfaces.RestaurantService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;


@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5174", "http://localhost:5173"})
public class AdminController {
 
    private final RestaurantService restaurantService;
    private final CourierService courierService;
    private final CustomerService customerService;
    private final DiscountService discountService;

    @GetMapping("/customers/all")
    public ResponseEntity<?> getCustomers() {
        return new ResponseEntity<>(customerService.fetchAllCustomers(), HttpStatus.OK);
    }

    @GetMapping("/restaurants/all")
    public ResponseEntity<?> getRestaurants() {
        return new ResponseEntity<>(restaurantService.fetchAllRestaurants(), HttpStatus.OK);
    }

    @GetMapping("/couriers/all")
    public ResponseEntity<?> getCouriers() {
        return new ResponseEntity<>(courierService.fetchAllCouriers(), HttpStatus.OK);
    }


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

    @GetMapping("/restaurants/pending")
    public ResponseEntity<?> pendingRestaurants() {
        List<Restaurant> restaurants = restaurantService.fetchAllRestaurants();
        List<Restaurant> pending = new ArrayList<>();
        for (Restaurant rest : restaurants) {
            if (rest.getStatus().equals("pending")) {
                pending.add(rest);
            }
        }
        return new ResponseEntity<>(pending, HttpStatus.OK);
    }
    
    @GetMapping("/couriers/pending")
    public ResponseEntity<?> pendingCouriers() {
        List<Courier> couriers = courierService.fetchAllCouriers();
        List<Courier> pending = new ArrayList<>();
        for (Courier courier : couriers) {
            if (courier.getStatus().equals("pending")) {
                pending.add(courier);
            }
        }
        return new ResponseEntity<>(pending, HttpStatus.OK);
    }

    @PutMapping("/restaurant/{id}/ban")
    public ResponseEntity<?> banRestaurant(@PathVariable Long id) {
        Restaurant restaurant = restaurantService.findRestaurant(id);
        restaurant.setIsBanned(true);
        restaurantService.updateRestaurant(restaurant);
        return ResponseEntity.ok("Restaurant is banned!");
    }

    @PutMapping("/restaurant/{id}/unban")
    public ResponseEntity<?> unbanRestaurant(@PathVariable Long id) {
        Restaurant restaurant = restaurantService.findRestaurant(id);
        restaurant.setIsBanned(false);
        restaurantService.updateRestaurant(restaurant);
        return ResponseEntity.ok("Restaurant is unbanned!");
    }

    @PutMapping("/customer/{id}/ban")
    public ResponseEntity<?> banCustomer(@PathVariable Long id) {
        Customer customer = customerService.findCustomer(id);
        customer.setIsBanned(true);
        customerService.saveCustomer(customer);
        return ResponseEntity.ok("Customer is banned!");
    }

    @PutMapping("/customer/{id}/unban")
    public ResponseEntity<?> unbanCustomer(@PathVariable Long id) {
        Customer customer = customerService.findCustomer(id);
        customer.setIsBanned(false);
        customerService.saveCustomer(customer);
        return ResponseEntity.ok("Customer is unbanned!");
    }

    @PutMapping("/courier/{id}/ban")
    public ResponseEntity<?> banCourier(@PathVariable Long id) {
        Courier courier = courierService.findCourier(id);
        courier.setIsBanned(true);
        courierService.updateCourier(courier);
        return ResponseEntity.ok("Courier is banned!");
    }

    @PutMapping("/courier/{id}/unban")
    public ResponseEntity<?> unbanCourier(@PathVariable Long id) {
        Courier courier = courierService.findCourier(id);
        courier.setIsBanned(false);
        courierService.updateCourier(courier);
        return ResponseEntity.ok("Courier is unbanned!");
    }

    @GetMapping("/get-discounts")
    public ResponseEntity<?> getDiscounts() {
        return new ResponseEntity<>(discountService.fetchAllDiscounts(), HttpStatus.OK);
    }
    
    @PostMapping("/create-discount")
    public ResponseEntity<?> createDiscount(@RequestBody Discount discount) {
        return ResponseEntity.ok(discountService.saveDiscount(discount));
    }

    @PutMapping("/discounts/{id}/activate")
    public ResponseEntity<?> activateDiscount(@PathVariable Long id) {
        return ResponseEntity.ok(discountService.activateDiscount(id));
    }

    @PutMapping("/discounts/{id}/deactivate")
    public ResponseEntity<?> deactivateDiscount(@PathVariable Long id) {
        return ResponseEntity.ok(discountService.deactivateDiscount(id));
    }

    @DeleteMapping("/discounts/{id}")
    public void deleteDiscount(@PathVariable Long id) {
        discountService.deleteDiscount(id);
    }
}