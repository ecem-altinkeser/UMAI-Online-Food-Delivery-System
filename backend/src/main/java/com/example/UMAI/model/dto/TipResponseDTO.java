package com.example.UMAI.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.example.UMAI.model.entity.Order;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TipResponseDTO {
    private Long orderId;
    private double tipAmount;
    private String orderStatus;
    private LocalDateTime orderTime;
    private String customerName;
    private String courierName;
    private double totalOrderPrice;
    
    public TipResponseDTO(Order order) {
        this.orderId = order.getId();
        this.tipAmount = order.getTipAmount();
        this.orderStatus = order.getStatus();
        this.orderTime = order.getOrderTime();
        this.customerName = order.getCustomer().getFullName();
        this.courierName = order.getCourier() != null ? order.getCourier().getFullName() : null;
        this.totalOrderPrice = order.getTotalPrice();
    }
}