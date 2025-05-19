package com.example.UMAI.repository;

import com.example.UMAI.model.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByRestaurantIdOrderByTimestampDesc(Long restaurantId);
    List<Review> findByCustomerIdOrderByTimestampDesc(Long customerId);
    Review findByOrderId(Long orderId);
}