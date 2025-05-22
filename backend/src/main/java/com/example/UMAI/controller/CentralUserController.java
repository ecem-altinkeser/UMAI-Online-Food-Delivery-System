package com.example.UMAI.controller;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Stream;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.UMAI.config.jwt.JwtService;
import com.example.UMAI.model.dto.RegisterDTO;
import com.example.UMAI.model.dto.UserLoginDTO;
import com.example.UMAI.model.entity.Admin;
import com.example.UMAI.model.entity.Courier;
import com.example.UMAI.model.entity.Customer;
import com.example.UMAI.model.entity.Restaurant;
import com.example.UMAI.service.interfaces.CustomerService;
import lombok.RequiredArgsConstructor;
import com.example.UMAI.service.interfaces.RestaurantService;
import com.example.UMAI.service.interfaces.AdminService;
import com.example.UMAI.service.interfaces.CourierService;
import com.example.UMAI.service.interfaces.EmailService;

@RestController
@RequestMapping("/api/central-user")
@RequiredArgsConstructor
@CrossOrigin(origins = { "http://localhost:5174", "http://localhost:5173" })
public class CentralUserController {
    private final CustomerService customerService;
    private final RestaurantService restaurantService;
    private final AdminService adminService;
    private final EmailService emailService;
    private final CourierService courierService;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public ResponseEntity<?> createCustomer(@RequestBody RegisterDTO registerDTO) {
        System.out.println("Received registration request for customer: " + registerDTO.getRole() + " "
                + registerDTO.getLastname());
        if (customerService.emailExists(registerDTO.getEmail()) ||
                restaurantService.emailExists(registerDTO.getEmail()) ||
                courierService.emailExists(registerDTO.getEmail())) {
            return ResponseEntity.badRequest().body("Email is already registered.");
        }

        // if (!isPasswordValid(registerDTO.getPassword())) {
        // return ResponseEntity.badRequest().body("Password must be at least 8
        // characters long, contain one uppercase letter, one lowercase letter, and one
        // number.");
        // }
        if (registerDTO.getRole() == null || registerDTO.getRole().isEmpty()) {
            return ResponseEntity.badRequest().body("Role is required.");
        }
        if (registerDTO.getFirstname() == null || registerDTO.getFirstname().isEmpty()) {
            return ResponseEntity.badRequest().body("First name is required.");
        }

        switch (registerDTO.getRole()) {
            case "CUSTOMER":
                Customer customer = new Customer();
                customer.setFirstname(registerDTO.getFirstname());
                customer.setLastname(registerDTO.getLastname());
                customer.setEmail(registerDTO.getEmail());
                customer.setPassword(registerDTO.getPassword());
                customer.setPhoneNumber(registerDTO.getPhoneNumber());
                customer.setIsBanned(false);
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
                restaurant.setIsBanned(false);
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
                courier.setIsBanned(false);
                courier.setTotalGain(0.0);
                Courier registeredCourier = courierService.saveCourier(courier);
                return ResponseEntity.ok(registeredCourier);
            default:
                return ResponseEntity.badRequest().body("Invalid role specified.");
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody UserLoginDTO userDTO) {
        System.out.println("Here for login operation");
        if (userDTO.getEmail() == null || userDTO.getEmail().isEmpty()) {
            return ResponseEntity.badRequest().body("Email is required.");
        }

        if (userDTO.getPassword() == null || userDTO.getPassword().isEmpty()) {
            return ResponseEntity.badRequest().body("Password is required.");
        }

        // Try logging in as Customer
        if (customerService.emailExists(userDTO.getEmail())) {
            Optional<Customer> customerOpt = customerService.findByEmail(userDTO.getEmail()); // get customer by email only
            if (customerOpt.isPresent()) {
                Customer customer = customerOpt.get();
                if (passwordEncoder.matches(userDTO.getPassword(), customer.getPassword())) {  // verify password here
                    if (customer.getIsBanned()) {
                        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Customer is banned. Contact admin!");
                    }
                    String token = jwtService.generateToken(customer.getEmail(), customer.getRole().name());
                    return ResponseEntity.ok(Map.of(
                        "token", token,
                        "role", "CUSTOMER",
                        "user", customer
                    ));
                } else {
                    return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials for customer.");
                }
            }
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials for customer.");
        }

        // Try logging in as Restaurant
        if (restaurantService.emailExists(userDTO.getEmail())) {
            Optional<Restaurant> restaurant = restaurantService.findByEmail(userDTO.getEmail());
            if (restaurant.isPresent() && passwordEncoder.matches(userDTO.getPassword(), restaurant.get().getPassword())) {
                if (restaurant.get().getIsBanned()) {
                    return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Restaurant is banned. Contact admin!");
                } else if (!"registered".equals(restaurant.get().getStatus())) {
                    return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Admin did not approve registration yet.");
                }
                String token = jwtService.generateToken(restaurant.get().getEmail(), restaurant.get().getRole().name());
                return ResponseEntity.ok(Map.of(
                    "token", token,
                    "role", "RESTAURANT",
                    "user", restaurant.get()
                ));
            }
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials for restaurant.");
        }

        // Try Courier login
        if (courierService.emailExists(userDTO.getEmail())) {
            Optional<Courier> courier = courierService.findByEmail(userDTO.getEmail());
            if (courier.isPresent() && passwordEncoder.matches(userDTO.getPassword(), courier.get().getPassword())) {
                if (courier.get().getIsBanned()) {
                    return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Courier is banned. Contact admin!");
                } else if (!"registered".equals(courier.get().getStatus())) {
                    return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Admin did not approve registration yet.");
                }
                String token = jwtService.generateToken(courier.get().getEmail(), courier.get().getRole().name());
                return ResponseEntity.ok(Map.of(
                    "token", token,
                    "role", "COURIER",
                    "user", courier.get()
                ));
            }
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials for courier.");
        }

        // Try Admin login
        if (adminService.emailExists(userDTO.getEmail())) {
            Optional<Admin> admin = adminService.findByEmail(userDTO.getEmail());
            if (admin.isPresent() && passwordEncoder.matches(userDTO.getPassword(), admin.get().getPassword())) {
                String token = jwtService.generateToken(admin.get().getEmail(), admin.get().getRole().name());
                return ResponseEntity.ok(Map.of(
                    "token", token,
                    "role", "ADMIN",
                    "user", admin.get()
                ));
            }
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials for admin.");
        }

        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No account found with this email.");
    }

    @PutMapping("/change-password")
    public ResponseEntity<?> changePassword(
            @RequestParam String email,
            @RequestParam String password,
            @RequestParam String newPassword) {
        System.out.println("Here for change-password operation");
        if (email == null || email.isEmpty()) {
            return ResponseEntity.badRequest().body("Email is required.");
        }

        if (password == null || password.isEmpty()) {
            return ResponseEntity.badRequest().body("Current password is required.");
        }

        if (newPassword == null || newPassword.isEmpty()) {
            return ResponseEntity.badRequest().body("New password is required.");
        }

        // Try as Customer
        if (customerService.emailExists(email)) {
            Optional<Customer> customer = customerService.loginCustomer(email, password);
            if (customer.isPresent()) {
                Customer updatedCustomer = customer.get();
                updatedCustomer.setPassword(newPassword);
                customerService.saveCustomer(updatedCustomer);
                return ResponseEntity.ok("Password changed successfully for customer.");
            } else {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid customer credentials.");
            }
        }

        // Try as Restaurant
        if (restaurantService.emailExists(email)) {
            Optional<Restaurant> restaurant = restaurantService.loginRestaurant(email, password);
            if (restaurant.isPresent()) {
                Restaurant updatedRestaurant = restaurant.get();
                updatedRestaurant.setPassword(newPassword);
                restaurantService.saveRestaurant(updatedRestaurant);
                return ResponseEntity.ok("Password changed successfully for restaurant.");
            } else {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid restaurant credentials.");
            }
        }

        // Try as Courier
        if (courierService.emailExists(email)) {
            Optional<Courier> courier = courierService.loginCourier(email, password);
            if (courier.isPresent()) {
                Courier updatedCourier = courier.get();
                updatedCourier.setPassword(newPassword);
                courierService.saveCourier(updatedCourier);
                return ResponseEntity.ok("Password changed successfully for courier.");
            } else {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid courier credentials.");
            }
        }

        if (adminService.emailExists(email)) {
            Optional<Admin> admin = adminService.loginAdmin(email, password);
            if (admin.isPresent()) {
                Admin updatedAdmin = admin.get();
                updatedAdmin.setPassword(newPassword);
                adminService.saveAdmin(updatedAdmin);
                return ResponseEntity.ok("Password changed successfully for courier.");
            } else {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid courier credentials.");
            }
        }

        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No account found with this email.");
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestParam String email) {
        // 1. find which service owns this email
        String token = UUID.randomUUID().toString();
        Instant expires = Instant.now().plus(1, ChronoUnit.HOURS);

        if (customerService.emailExists(email)) {
            customerService.createPasswordResetToken(email, token, expires);
        } else if (restaurantService.emailExists(email)) {
            restaurantService.createPasswordResetToken(email, token, expires);
        } else if (courierService.emailExists(email)) {
            courierService.createPasswordResetToken(email, token, expires);
        } else if (adminService.emailExists(email)) {
            adminService.createPasswordResetToken(email, token, expires);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No account found.");
        }

        String link = "http://localhost:5173/reset-password?token=" + token;
        emailService.sendResetEmail(email, link);
        return ResponseEntity.ok("Reset link sent if that email exists.");
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(
            @RequestParam String token,
            @RequestParam String newPassword) {
        // 1. try each service to resolve the token
        Optional<?> userOpt = Stream.of(
                customerService.getByResetToken(token).map(u -> (Object) u),
                restaurantService.getByResetToken(token).map(u -> (Object) u),
                courierService.getByResetToken(token).map(u -> (Object) u),
                adminService.getByResetToken(token).map(u -> (Object) u))
                .filter(Optional::isPresent)
                .findFirst()
                .orElse(Optional.empty());

        if (userOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Invalid or expired token.");
        }

        Object user = userOpt.get();
        // 2. set new password and clear token
        if (user instanceof Customer) {
            Customer c = (Customer) user;
            c.setPassword(newPassword);
            customerService.clearPasswordResetToken(c);
        } else if (user instanceof Restaurant) {
            Restaurant r = (Restaurant) user;
            r.setPassword(newPassword);
            restaurantService.clearPasswordResetToken(r);
        } else if (user instanceof Courier) {
            Courier c = (Courier) user;
            c.setPassword(newPassword);
            courierService.clearPasswordResetToken(c);
        } else if (user instanceof Admin) {
            Admin a = (Admin) user;
            a.setPassword(newPassword);
            adminService.clearPasswordResetToken(a);
        }
        return ResponseEntity.ok("Password updated.");
    }

    @GetMapping("/validate-reset-token")
    public ResponseEntity<?> validateResetToken(@RequestParam String token) {
        // try each service type
        boolean valid = customerService.getByResetToken(token).isPresent() ||
                restaurantService.getByResetToken(token).isPresent() ||
                courierService.getByResetToken(token).isPresent() ||
                adminService.getByResetToken(token).isPresent();

        return valid
                ? ResponseEntity.ok().build()
                : ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body("Invalid or expired token.");
    }

}