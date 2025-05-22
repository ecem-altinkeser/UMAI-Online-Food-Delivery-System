package com.example.UMAI.service.interfaces;

import java.util.List;
import java.util.Optional;

import org.springframework.security.core.userdetails.UserDetails;

import com.example.UMAI.model.entity.Customer;
import com.example.UMAI.model.entity.Order;
import java.time.Instant;

public interface CustomerService {
    Customer saveCustomer(Customer customer);
    Customer findCustomer(Long id);
    List<Customer> fetchAllCustomers();
    boolean emailExists(String email);
    Optional<Customer> loginCustomer(String email, String password);
    List<Order> getCustomerOrders(Long customerId);
    void deleteCustomer(Long id);
    void createPasswordResetToken(String email, String token, Instant expiresAt);
    public Optional<Customer> getByResetToken(String token);
    public void clearPasswordResetToken(Customer c);
    UserDetails loadUserByEmail(String email);
    Optional<Customer> findByEmail(String email);
}