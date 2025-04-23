package com.example.UMAI.service.interfaces;

import com.example.UMAI.model.entity.Payment;
import com.example.UMAI.model.entity.Order;

public interface PaymentService {
    Payment processPayment(String cardNumber, String cardholderName, String expirationDate, String cvcCode, Order order);
    Payment findPaymentByOrderId(Long orderId);
}