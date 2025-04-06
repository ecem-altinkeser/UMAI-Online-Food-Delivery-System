package com.example.UMAI.repository;

import com.example.UMAI.model.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    Order findById(long id);
    List<Order> findByStatus(String status);
    List<Order> findByCustomerId(long customerId);
    List<Order> findByCourierId(long courierId);
    List<Order> findByRestaurantId(long restaurantId);
    List<Order> findByDeliveryAddress(String deliveryAddress);
    List<Order> findByTotalPrice(double totalPrice);
    List<Order> findByPaymentMethod(String paymentMethod);
}