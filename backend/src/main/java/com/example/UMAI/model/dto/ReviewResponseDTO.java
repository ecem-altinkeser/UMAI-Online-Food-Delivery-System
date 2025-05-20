package com.example.UMAI.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.example.UMAI.model.entity.Review;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReviewResponseDTO {
    private Long id;
    private Long orderId;
    private Long restaurantId;
    private String restaurantName;
    private String customerName;
    private Integer rating;
    private String comment;
    private LocalDateTime timestamp;
    private LocalDateTime orderTime;
    private Double totalPrice;
    
    public ReviewResponseDTO(Review review) {
        this.id = review.getId();
        this.orderId = review.getOrder().getId();
        this.restaurantId = review.getRestaurant().getId();
        this.restaurantName = review.getRestaurant().getRestaurantName();
        this.customerName = review.getCustomer().getFullName();
        this.rating = review.getRating();
        this.comment = review.getComment();
        this.timestamp = review.getTimestamp();
        this.orderTime = review.getOrder().getOrderTime();
        this.totalPrice = review.getOrder().getTotalPrice();
    }
}