package com.example.UMAI.repository;

import com.example.UMAI.model.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerRepository extends JpaRepository<Customer, Long> {
    Customer findByEmail(String email);
    Customer findById(long id);
    Customer findByFirstnameAndLastname(String firstname, String lastname);
    Customer findByPhoneNumber(String phoneNumber);
    Customer findByAddress(String address);
}