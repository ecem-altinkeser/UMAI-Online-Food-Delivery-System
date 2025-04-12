package com.example.UMAI.service.interfaces;

import com.example.UMAI.model.entity.Order;
import java.util.List;

public interface OrderService {
    List<Order> getAllOrders();
    Order findOrder(Long id);
    List<Order> getOrdersByCustomerId(Long customerId);
    Order saveOrder(Order order);
}