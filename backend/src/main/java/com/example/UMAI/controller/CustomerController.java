package com.example.UMAI.controller;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import com.example.UMAI.model.dto.OrderResponseDTO;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.example.UMAI.model.dto.UserLoginDTO;
import com.example.UMAI.model.entity.Customer;
import com.example.UMAI.model.entity.Order;
import com.example.UMAI.service.interfaces.CustomerService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PutMapping;


@RestController
@RequestMapping("/api/customer")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5174", "http://localhost:5173"})
public class CustomerController {

    private final CustomerService customerService;


    @GetMapping("/all")
    public ResponseEntity<List<Customer>> getCustomers() {
        List<Customer> customers = customerService.fetchAllCustomers();
        return new ResponseEntity<>(customers, HttpStatus.OK);
    }

    @GetMapping("/all/{id}")
    public ResponseEntity<Customer> getCustomerById(@PathVariable Long id) {
        Customer customer = customerService.findCustomer(id);
        if (customer != null) {
            return new ResponseEntity<>(customer, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginCustomer(@RequestBody UserLoginDTO userDTO) {
        Optional<Customer> customer = customerService.loginCustomer(userDTO.getEmail(), userDTO.getPassword());
        if (customer.isPresent()) {
            return ResponseEntity.ok(customer);
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
    }    

    @PutMapping("/change-password")
    public ResponseEntity<?> changeCustomerPassword(
        @RequestParam String email, 
        @RequestParam String password, 
        @RequestParam String newPassword
    ) {
        Optional<Customer> oldCustomer = customerService.loginCustomer(email, password);
        if (oldCustomer.isPresent()) {
            Customer newCustomer = oldCustomer.get();
            newCustomer.setPassword(newPassword);
            customerService.saveCustomer(newCustomer);
            return ResponseEntity.ok(newCustomer);
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials!");

    }

    @PutMapping("/update")
    public ResponseEntity<?> updateCustomer(@RequestBody Customer customer) {
        Customer existingCustomer = customerService.findCustomer(customer.getId());

        if (existingCustomer != null) {

            if (customer.getFirstname() != null) {
                existingCustomer.setFirstname(customer.getFirstname());
            }
            if (customer.getLastname() != null) {
                existingCustomer.setLastname(customer.getLastname());
            }
            if (customer.getEmail() != null) {
                existingCustomer.setEmail(customer.getEmail());
            }
            if (customer.getPhoneNumber() != null) {
                existingCustomer.setPhoneNumber(customer.getPhoneNumber());
            }
            if (customer.getAddress() != null) {
                existingCustomer.setAddress(customer.getAddress());
            }
            if (customer.getPassword() != null) {
                existingCustomer.setPassword(customer.getPassword());
            }
            
            customerService.saveCustomer(existingCustomer);

            return ResponseEntity.ok(existingCustomer);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Customer not found.");
        }
    }

    @GetMapping("/{customerId}/orders")
    public ResponseEntity<List<OrderResponseDTO>> getCustomerOrders(@PathVariable Long customerId) {
        List<Order> orders = customerService.getCustomerOrders(customerId);
        List<OrderResponseDTO> result = orders.stream().map(OrderResponseDTO::new).collect(Collectors.toList());
        return ResponseEntity.ok(result);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteCustomer(@PathVariable Long id) {
        customerService.deleteCustomer(id);
        return ResponseEntity.ok("Customer deleted successfully");
    }

}