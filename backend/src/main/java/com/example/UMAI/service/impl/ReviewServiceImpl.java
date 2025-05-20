package com.example.UMAI.service.impl;

import com.example.UMAI.model.entity.Review;
import com.example.UMAI.model.entity.Restaurant;
import com.example.UMAI.repository.ReviewRepository;
import com.example.UMAI.service.interfaces.ReviewService;
import com.example.UMAI.service.interfaces.RestaurantService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepository;
    private final RestaurantService restaurantService;

    @Override
    @Transactional
    public Review saveReview(Review review) {
        Review savedReview = reviewRepository.save(review);
        // Update restaurant rating after saving review
        if (savedReview.getRating() != null && savedReview.getRating() > 0) {
            updateRestaurantRating(savedReview.getRestaurant().getId());
        }
        return savedReview;
    }

    @Override
    public Review getReviewById(Long id) {
        return reviewRepository.findById(id).orElse(null);
    }

    @Override
    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }

    @Override
    public List<Review> getReviewsByRestaurantId(Long restaurantId) {
        return reviewRepository.findByRestaurantIdOrderByTimestampDesc(restaurantId);
    }

    @Override
    public List<Review> getReviewsByCustomerId(Long customerId) {
        return reviewRepository.findByCustomerIdOrderByTimestampDesc(customerId);
    }

    @Override
    public Review getReviewByOrderId(Long orderId) {
        return reviewRepository.findByOrderId(orderId);
    }

    @Override
    @Transactional
    public void deleteReview(Long id) {
        Review review = getReviewById(id);
        if (review != null) {
            Long restaurantId = review.getRestaurant().getId();
            reviewRepository.deleteById(id);
            // Update restaurant rating after deleting review
            updateRestaurantRating(restaurantId);
        }
    }

    @Override
    @Transactional
    public void updateRestaurantRating(Long restaurantId) {
        List<Review> reviews = getReviewsByRestaurantId(restaurantId);
        
        // Filter reviews that have ratings (not null and greater than 0)
        List<Review> reviewsWithRating = reviews.stream()
                .filter(review -> review.getRating() != null && review.getRating() > 0)
                .toList();
        
        if (!reviewsWithRating.isEmpty()) {
            double averageRating = reviewsWithRating.stream()
                    .mapToInt(Review::getRating)
                    .average()
                    .orElse(0.0);
            
            Restaurant restaurant = restaurantService.findRestaurant(restaurantId);
            if (restaurant != null) {
                restaurant.setRating(Math.round(averageRating * 100.0) / 100.0); // Round to 2 decimal places
                restaurantService.saveRestaurant(restaurant);
            }
        } else {
            // If no reviews with ratings exist, set default rating
            Restaurant restaurant = restaurantService.findRestaurant(restaurantId);
            if (restaurant != null) {
                restaurant.setRating(0.0);
                restaurantService.saveRestaurant(restaurant);
            }
        }
    }
}