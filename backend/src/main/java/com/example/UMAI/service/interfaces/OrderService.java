package com.example.UMAI.service.interfaces;

import com.example.UMAI.model.entity.Order;
import java.util.List;
import java.util.Optional;

public interface OrderService {
    List<Order> getAllOrders();
    Order findOrder(Long id);
    List<Order> getOrdersByCustomerId(Long customerId);
    Order saveOrder(Order order);
    void deleteOrder(Long id);
    List<Order> getOrdersByRestaurantId(Long restaurantId);


    List<Order> getOrdersForCourier(Long courierId);
    Optional<Order> getById(Long orderId);
    
}