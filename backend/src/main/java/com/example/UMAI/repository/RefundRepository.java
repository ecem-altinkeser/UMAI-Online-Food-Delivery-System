package com.example.UMAI.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.UMAI.model.entity.Refund;

@Repository
public interface RefundRepository extends JpaRepository<Refund, Long> {
    Refund findByOrderId(Long orderId);
}