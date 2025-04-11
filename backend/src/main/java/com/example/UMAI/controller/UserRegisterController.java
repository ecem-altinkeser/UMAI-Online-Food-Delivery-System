package com.example.UMAI.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.example.UMAI.model.dto.RegisterDTO;
import com.example.UMAI.model.entity.Courier;
import com.example.UMAI.model.entity.Customer;
import com.example.UMAI.model.entity.Restaurant;
import com.example.UMAI.service.interfaces.CustomerService;
import lombok.RequiredArgsConstructor;
import com.example.UMAI.service.interfaces.RestaurantService;
import com.example.UMAI.service.interfaces.CourierService;


@RestController
@RequestMapping("/api/userregister")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5174")
public class UserRegisterController {
    private final CustomerService customerService;
    private final RestaurantService restaurantService;
    private final CourierService courierService;

    @PostMapping("/register")
    public ResponseEntity<?> createCustomer(@RequestBody RegisterDTO registerDTO) {
        System.out.println("Received registration request for customer: " + registerDTO.getRole() + " " + registerDTO.getLastname());
        if (customerService.emailExists(registerDTO.getEmail()) || restaurantService.emailExists(registerDTO.getEmail())) {
            return ResponseEntity.badRequest().body("Email is already registered.");
        }

        // if (!isPasswordValid(registerDTO.getPassword())) {
        //     return ResponseEntity.badRequest().body("Password must be at least 8 characters long, contain one uppercase letter, one lowercase letter, and one number.");
        // }
        if (registerDTO.getRole() == null || registerDTO.getRole().isEmpty()) {
            return ResponseEntity.badRequest().body("Role is required.");
        }
        if (registerDTO.getFirstname() == null || registerDTO.getFirstname().isEmpty()) {
            return ResponseEntity.badRequest().body("First name is required.");
        }

        switch(registerDTO.getRole()) {
            case "CUSTOMER":
                Customer customer = new Customer();
                customer.setFirstname(registerDTO.getFirstname());
                customer.setLastname(registerDTO.getLastname());
                customer.setEmail(registerDTO.getEmail());
                customer.setPassword(registerDTO.getPassword());
                customer.setPhoneNumber(registerDTO.getPhoneNumber());
                Customer registeredCustomer = customerService.saveCustomer(customer);
                return ResponseEntity.ok(registeredCustomer);
            case "RESTAURANT":
                Restaurant restaurant = new Restaurant();
                restaurant.setRestaurantName(registerDTO.getRestaurantName());
                restaurant.setEmail(registerDTO.getEmail());
                restaurant.setPassword(registerDTO.getPassword());
                restaurant.setPhoneNumber(registerDTO.getPhoneNumber());
                restaurant.setAddress(registerDTO.getAddress());
                restaurant.setFirstname(registerDTO.getFirstname());
                restaurant.setLastname(registerDTO.getLastname());
                Restaurant registeredRestaurant = restaurantService.saveRestaurant(restaurant);
                return ResponseEntity.ok(registeredRestaurant);
            case "COURIER":
                Courier courier = new Courier();
                courier.setFirstname(registerDTO.getFirstname());
                courier.setLastname(registerDTO.getLastname());
                courier.setEmail(registerDTO.getEmail());
                courier.setPassword(registerDTO.getPassword());
                courier.setPhoneNumber(registerDTO.getPhoneNumber());
                courier.setVehicleType(registerDTO.getVehicleType());
                Courier registeredCourier = courierService.saveCourier(courier);
                return ResponseEntity.ok(registeredCourier);
            default:
                return ResponseEntity.badRequest().body("Invalid role specified.");
        }
    }
}
