package com.example.UMAI.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PaymentDTO {
    private Long orderId;
    private String cardNumber;
    private String cardholderName;
    private String expirationDate;
    private String cvcCode;
}