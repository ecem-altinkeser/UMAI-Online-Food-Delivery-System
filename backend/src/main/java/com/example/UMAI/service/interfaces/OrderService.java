package com.example.UMAI.service.interfaces;

import com.example.UMAI.model.dto.CourierAvailabilityDTO;
import com.example.UMAI.model.dto.OrderResponseDTO;
import com.example.UMAI.model.dto.OrderStatusUpdateDTO;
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

    /** Flip a courier’s available flag on/off */
    void setCourierAvailability(CourierAvailabilityDTO dto);

    /** New incoming requests (LOOKING_FOR_COURIER & unassigned) */
    List<Order> getOrderRequests(Long courierId);

    /** Orders this courier has accepted or is on the way */
    List<Order> getAssignedOrders(Long courierId);

    /** Orders this courier has explicitly rejected */
    List<Order> getRejectedOrders(Long courierId);

    /**
     * Move an order through COURIER_ASSIGNED → ON_THE_WAY → DELIVERED (or REJECTED)
     */
    Order updateOrderStatus(
            Long courierId,
            Long orderId,
            OrderStatusUpdateDTO dto);
}