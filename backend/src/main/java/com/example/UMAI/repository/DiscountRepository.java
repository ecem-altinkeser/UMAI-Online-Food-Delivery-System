package com.example.UMAI.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.UMAI.model.entity.Discount;
import java.util.List;

public interface DiscountRepository extends JpaRepository<Discount, Long> {    
    List<Discount> findByActiveTrue();
}