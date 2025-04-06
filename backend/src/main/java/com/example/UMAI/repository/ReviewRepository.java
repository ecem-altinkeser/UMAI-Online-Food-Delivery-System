package com.example.UMAI.repository;

import com.example.UMAI.model.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    Review findById(long id);
    List<Review> findByOrderId(long orderId);
    List<Review> findByRating(int rating);
    List<Review> findByComment(String comment);
    List<Review> findByStatus(String status);
    List<Review> findByUserId(long userId);
    List<Review> findByCourierId(long courierId);
    List<Review> findByRestaurantId(long restaurantId);
}



