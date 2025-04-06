package com.example.UMAI.repository;

import com.example.UMAI.model.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
    OrderItem findById(long id);
    List<OrderItem> findByOrderId(long orderId);
    List<OrderItem> findByMenuItemId(long menuItemId);
    List<OrderItem> findByQuantity(int quantity);
    List<OrderItem> findByPrice(double price);
    List<OrderItem> findByTotalPrice(double totalPrice);
    List<OrderItem> findByStatus(String status);
}