package com.example.UMAI.model.dto;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderResponseDTO {
    private Long id;
    private LocalDateTime orderTime;
    private String status;
    private String customerAddress;
    private String restaurantName;
    private double totalPrice;
    private double tipAmount;

    public OrderResponseDTO(com.example.UMAI.model.entity.Order o) {
        this.id              = o.getId();
        this.orderTime       = o.getOrderTime();
        this.status          = o.getStatus();
        this.customerAddress = o.getCustomer().getAddress();
        this.restaurantName  = o.getRestaurant().getRestaurantName();
        this.totalPrice      = o.getTotalPrice();
        this.tipAmount        = o.getTipAmount();
    }
}