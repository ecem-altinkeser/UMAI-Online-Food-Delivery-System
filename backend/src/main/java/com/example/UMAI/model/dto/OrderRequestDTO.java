package com.example.UMAI.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderRequestDTO {
    private Long customerId;
    private Long restaurantId;
    private List<OrderItemRequestDTO> items;
    private PaymentDTO paymentDetails;
    //boolean pay? eklenebilir bunu yaparsan order controllerda null check yerine boolean check yapabilirsin

    
}