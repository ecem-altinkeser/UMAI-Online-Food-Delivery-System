package com.example.UMAI.service.impl;

import java.time.LocalDateTime;

import org.springframework.stereotype.Service;

import com.example.UMAI.model.entity.Order;
import com.example.UMAI.model.entity.Payment;
import com.example.UMAI.repository.PaymentRepository;
import com.example.UMAI.service.interfaces.PaymentService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepository;
    
    @Override
    public Payment processPayment(String cardNumber, String cardholderName, String expirationDate, String cvcCode, Order order) {
        Payment payment = new Payment();
        payment.setCardNumber(cardNumber);
        payment.setCardholderName(cardholderName);
        payment.setExpirationDate(expirationDate);
        payment.setCvcCode(cvcCode);
        payment.setOrder(order);
        payment.setPaymentTime(LocalDateTime.now());
        
        return paymentRepository.save(payment);
    }
    
    @Override
    public Payment findPaymentByOrderId(Long orderId) {
        return paymentRepository.findByOrderId(orderId);
    }
}