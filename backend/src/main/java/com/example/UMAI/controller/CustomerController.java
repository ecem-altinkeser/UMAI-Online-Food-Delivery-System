package com.example.UMAI.controller;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.example.UMAI.model.entity.Customer;
import com.example.UMAI.service.interfaces.CustomerService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/customer")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class CustomerController {

    private final CustomerService customerService;


    @GetMapping("/all")
    public ResponseEntity<List<Customer>> getUsers() {
        List<Customer> customers = customerService.fetchAllCustomers();
        return new ResponseEntity<>(customers, HttpStatus.OK);
    }

    @GetMapping("/all/{id}")
    public ResponseEntity<Customer> getUserById(@PathVariable Long id) {
        Customer customer = customerService.findCustomer(id);
        if (customer != null) {
            return new ResponseEntity<>(customer, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> createCustomer(@RequestBody Customer customer) {
        System.out.println("here");
        if (customerService.emailExists(customer.getEmail())) {
            return ResponseEntity.badRequest().body("Email is already registered.");
        }
        System.out.println("here2");
        Customer registeredCustomer = customerService.saveCustomer(customer);
        return ResponseEntity.ok(registeredCustomer);
    }
}