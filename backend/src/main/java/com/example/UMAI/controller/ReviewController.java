package com.example.UMAI.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.UMAI.model.dto.ReviewRequestDTO;
import com.example.UMAI.model.dto.ReviewResponseDTO;
import com.example.UMAI.model.entity.Order;
import com.example.UMAI.model.entity.Review;
import com.example.UMAI.model.entity.Restaurant;
import com.example.UMAI.service.interfaces.OrderService;
import com.example.UMAI.service.interfaces.ReviewService;
import com.example.UMAI.service.interfaces.RestaurantService;
import lombok.RequiredArgsConstructor;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/review")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5174", "http://localhost:5173"})
public class ReviewController {

    private final ReviewService reviewService;
    private final OrderService orderService;
    private final RestaurantService restaurantService;

    @GetMapping("/restaurant/{restaurantId}")
    public ResponseEntity<List<ReviewResponseDTO>> getReviewsByRestaurant(@PathVariable Long restaurantId) {
        List<Review> reviews = reviewService.getReviewsByRestaurantId(restaurantId);
        List<ReviewResponseDTO> reviewDTOs = reviews.stream()
                .map(ReviewResponseDTO::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(reviewDTOs);
    }

    @GetMapping("/order/{orderId}")
    public ResponseEntity<ReviewResponseDTO> getReviewByOrder(@PathVariable Long orderId) {
        Review review = reviewService.getReviewByOrderId(orderId);
        
        if (review == null) {
            return ResponseEntity.notFound().build();
        }

        ReviewResponseDTO dto = new ReviewResponseDTO(review);
        return ResponseEntity.ok(dto);
    }

    @PostMapping("/submit")
    public ResponseEntity<?> submitReview(@RequestBody ReviewRequestDTO reviewRequestDTO) {
        Order order = orderService.findOrder(reviewRequestDTO.getOrderId());
        
        if (order == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Order not found");
        }

        // Check if order is delivered (only delivered orders can be reviewed)
        if (!"DELIVERED".equals(order.getStatus())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Only delivered orders can be reviewed");
        }

        // Check if review already exists for this order
        Review existingReview = reviewService.getReviewByOrderId(reviewRequestDTO.getOrderId());
        if (existingReview != null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Review already exists for this order");
        }

        // Validate that at least rating or comment is provided
        if (reviewRequestDTO.getRating() == null)  {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(" rating  must be provided");
        }

        // Validate rating range if provided
        if (reviewRequestDTO.getRating() != null && 
                (reviewRequestDTO.getRating() < 1 || reviewRequestDTO.getRating() > 5)) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Rating must be between 1 and 5");
        }

        // Create and save the review
        Review review = new Review();
        review.setOrder(order);
        review.setCustomer(order.getCustomer());
        review.setRestaurant(order.getRestaurant());
        review.setRating(reviewRequestDTO.getRating());
        review.setComment(reviewRequestDTO.getComment());
        review.setTimestamp(LocalDateTime.now());
        
        Review savedReview = reviewService.saveReview(review);
        
        // Update restaurant's average rating if this review has a rating
        if (reviewRequestDTO.getRating() != null) {
            updateRestaurantAverageRating(order.getRestaurant(), reviewRequestDTO.getRating());
        }
        
        ReviewResponseDTO dto = new ReviewResponseDTO(savedReview);
        return ResponseEntity.ok(dto);
    }

    /**
     * Updates the restaurant's average rating based on all reviews with ratings
     */
    private void updateRestaurantAverageRating(Restaurant restaurant, Integer newRating) {
        if (restaurant.getRating() != null) {
            restaurant.setTotalRatingPoints(restaurant.getTotalRatingPoints() + newRating);
            restaurant.setRatingCount(restaurant.getRatingCount() + 1);
            
            double averageRating = (double) restaurant.getTotalRatingPoints() / restaurant.getRatingCount();
            restaurant.setRating(averageRating);
            System.out.println("Restaurant rating updated to: " + restaurant.getRating());
        }
        else {
            restaurant.setRating((double) newRating);
            restaurant.setTotalRatingPoints(newRating);
            restaurant.setRatingCount(1);
            System.out.println("Restaurant rating is null, setting it to: " + restaurant.getRating());
        }
        restaurantService.updateRestaurant(restaurant);
    }

    /*
    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateReview(@PathVariable Long id, @RequestBody ReviewRequestDTO reviewRequestDTO) {
        Review review = reviewService.getReviewById(id);
        
        if (review == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Review not found");
        }

        // Validate that at least rating or comment is provided
        if ((reviewRequestDTO.getRating() == null || reviewRequestDTO.getRating() == 0) 
                && (reviewRequestDTO.getComment() == null || reviewRequestDTO.getComment().trim().isEmpty())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Either rating or comment must be provided");
        }

        // Validate rating range if provided
        if (reviewRequestDTO.getRating() != null && 
                (reviewRequestDTO.getRating() < 1 || reviewRequestDTO.getRating() > 5)) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Rating must be between 1 and 5");
        }

        review.setRating(reviewRequestDTO.getRating());
        review.setComment(reviewRequestDTO.getComment());
        review.setTimestamp(LocalDateTime.now()); // Update timestamp when review is modified
        
        Review updatedReview = reviewService.saveReview(review);
        
        // Recalculate restaurant's average rating after update
        updateRestaurantAverageRating(review.getRestaurant().getId());
        
        ReviewResponseDTO dto = new ReviewResponseDTO(updatedReview);
        return ResponseEntity.ok(dto);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteReview(@PathVariable Long id) {
        Review review = reviewService.getReviewById(id);
        
        if (review == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Review not found");
        }
        
        Long restaurantId = review.getRestaurant().getId();
        reviewService.deleteReview(id);
        
        // Recalculate restaurant's average rating after deletion
        updateRestaurantAverageRating(restaurantId);
        
        return ResponseEntity.ok().body("Review successfully deleted");
    }

    @GetMapping("/all")
    public ResponseEntity<List<ReviewResponseDTO>> getAllReviews() {
        List<Review> reviews = reviewService.getAllReviews();
        List<ReviewResponseDTO> reviewDTOs = reviews.stream()
                .map(ReviewResponseDTO::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(reviewDTOs);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getReviewById(@PathVariable Long id) {
        Review review = reviewService.getReviewById(id);
        if (review != null) {
            ReviewResponseDTO dto = new ReviewResponseDTO(review);
            return ResponseEntity.ok(dto);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Review not found");
        }
    }
    */
}