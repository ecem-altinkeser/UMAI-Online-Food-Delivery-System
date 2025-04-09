package com.example.UMAI.service.interfaces;

import java.util.List;
import com.example.UMAI.model.entity.Customer;

public interface CustomerService {
    Customer saveCustomer(Customer customer);
    Customer findCustomer(Long id);
    List<Customer> fetchAllCustomers();
    boolean emailExists(String email);
}