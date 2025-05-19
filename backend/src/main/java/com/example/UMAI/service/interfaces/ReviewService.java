package com.example.UMAI.service.interfaces;

import com.example.UMAI.model.entity.Review;
import java.util.List;

public interface ReviewService {
    Review saveReview(Review review);
    Review getReviewById(Long id);
    List<Review> getAllReviews();
    List<Review> getReviewsByRestaurantId(Long restaurantId);
    List<Review> getReviewsByCustomerId(Long customerId);
    Review getReviewByOrderId(Long orderId);
    void deleteReview(Long id);
    void updateRestaurantRating(Long restaurantId);
}