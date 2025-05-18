package com.example.UMAI.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.example.UMAI.model.entity.Refund;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RefundResponseDTO {
    private Long id;
    private Long orderId;
    private String refundText;
    private String status;
    private LocalDateTime orderTime;
    private String customerName;
    private String restaurantName;
    private double totalPrice;
    
    
    public RefundResponseDTO(Refund refund) {
        this.id              = refund.getId();
        this.orderId         = refund.getOrder().getId();
        this.refundText      = refund.getRefundText();
        this.status          = refund.getStatus();
        this.orderTime       = refund.getOrder().getOrderTime();
        this.customerName = refund.getOrder().getCustomer().getFullName();
        this.restaurantName  = refund.getOrder().getRestaurant().getRestaurantName();
        this.totalPrice      = refund.getOrder().getTotalPrice();
        
    }
}