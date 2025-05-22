package com.example.UMAI.service.impl;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.example.UMAI.service.interfaces.CustomerService;
import com.example.UMAI.model.entity.Customer;
import com.example.UMAI.model.entity.Order;
import com.example.UMAI.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CustomerServiceImpl implements CustomerService {

    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public Customer saveCustomer(Customer customer) {
        customer.setPassword(passwordEncoder.encode(customer.getPassword()));
        return customerRepository.save(customer);
    }

    @Override
    public Customer findCustomer(Long id) {
        return customerRepository.findById(id).orElse(null);
    }

    @Override
    public List<Customer> fetchAllCustomers() {
        return customerRepository.findAll();
    }

    @Override
    public boolean emailExists(String email) {
        return customerRepository.checkEmail(email).isPresent();
    }

    @Override
    public Optional<Customer> loginCustomer(String email, String password) {
        return customerRepository.checkCustomer(email, password);
    }

    @Override
    public List<Order> getCustomerOrders(Long customerId) {
        Customer customer = customerRepository.findById(customerId).orElse(null);
        return customer.getOrders();
    }

    @Override
    public void deleteCustomer(Long id) {
        customerRepository.deleteById(id);
    }

    @Override
    public void createPasswordResetToken(String email, String token, Instant expiresAt) {
        Customer c = customerRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("No customer"));
        c.setResetPasswordToken(token);
        c.setResetPasswordExpiresAt(expiresAt);
        customerRepository.save(c);
    }

    @Override
    public Optional<Customer> getByResetToken(String token) {
        return customerRepository.findByResetPasswordToken(token)
                .filter(c -> c.getResetPasswordExpiresAt().isAfter(Instant.now()));
    }

    @Override
    public void clearPasswordResetToken(Customer c) {
        c.setResetPasswordToken(null);
        c.setResetPasswordExpiresAt(null);
        customerRepository.save(c);
    }

    @Override
    public UserDetails loadUserByEmail(String email) {
        return customerRepository.findByEmail(email)
            .orElseThrow(() -> new UsernameNotFoundException("Customer not found with email: " + email));
    }

    @Override
    public Optional<Customer> findByEmail(String email) {
        return customerRepository.findByEmail(email);
    }

}