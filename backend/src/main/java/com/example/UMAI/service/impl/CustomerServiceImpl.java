package com.example.UMAI.service.impl;

import java.util.List;
import java.util.Optional;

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

    @Override
    public Customer saveCustomer(Customer customer) {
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
}