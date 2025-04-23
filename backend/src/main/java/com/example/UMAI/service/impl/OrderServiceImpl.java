package com.example.UMAI.service.impl;

import com.example.UMAI.model.dto.CourierAvailabilityDTO;
import com.example.UMAI.model.dto.OrderStatusUpdateDTO;
import com.example.UMAI.model.entity.Courier;
import com.example.UMAI.model.entity.Order;
import com.example.UMAI.repository.OrderRepository;
//import com.example.UMAI.repository.OrderItemRepository;
import com.example.UMAI.service.interfaces.OrderService;
import com.example.UMAI.service.interfaces.CourierService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {
    private final CourierService courierService;
    private final OrderRepository orderRepository;
    // private final OrderItemRepository orderItemRepository;

    @Override
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    @Override
    public Order findOrder(Long id) {
        Optional<Order> orderOpt = orderRepository.findById(id);
        return orderOpt.orElse(null);
    }

    @Override
    public List<Order> getOrdersByCustomerId(Long customerId) {
        return orderRepository.findByCustomerId(customerId);
    }

    @Override
    public Order saveOrder(Order order) {
        if (order == null) {
            throw new IllegalArgumentException("Order cannot be null");
        }

        // order.getItems().forEach(orderItemRepository::save);
        return orderRepository.save(order);
    }

    @Override
    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }
    @Override
    public List<Order> getOrdersByRestaurantId(Long restaurantId) {
        return orderRepository.findByRestaurantId(restaurantId);
    }

    @Override
    public List<Order> getOrdersForCourier(Long courierId) {
        return orderRepository.findByCourierId(courierId);
    }

    @Override
    public Optional<Order> getById(Long orderId) {
        return orderRepository.findById(orderId);
    }

    @Override
    public void setCourierAvailability(CourierAvailabilityDTO dto) {
        Courier c = courierService.findCourier(dto.getCourierId());
        if (c == null) {
            throw new RuntimeException("Courier not found: " + dto.getCourierId());
        }
        c.setAvailable(dto.isAvailable());
        courierService.saveCourier(c);
    }

    /** 2) Incoming requests: LOOKING_FOR_COURIER & unassigned */
    @Override
    public List<Order> getOrderRequests(Long courierId) {
        return orderRepository.findByStatusAndCourierIsNull("LOOKING_FOR_COURIER");
    }

    /** 3) Accepted (COURIER_ASSIGNED) & on-the-way (ON_THE_WAY) */
    @Override
    public List<Order> getAssignedOrders(Long courierId) {
        return orderRepository.findByCourierIdAndStatusIn(
            courierId,
            List.of("COURIER_ASSIGNED", "ON_THE_WAY")
        );
    }

    /** 4) Rejected by this courier */
    @Override
    public List<Order> getRejectedOrders(Long courierId) {
        return orderRepository.findByCourierIdAndStatus(courierId, "COURIER_REJECTED");
    }

    /**
     * 5) Unified status update endpoint:
     *    - COURIER_ASSIGNED → assign courier
     *    - COURIER_REJECTED → clear courier + record rejection
     *    - ON_THE_WAY, DELIVERED → just flip status
     */
    @Override
    public Order updateOrderStatus(Long courierId, Long orderId, OrderStatusUpdateDTO dto) {
        Order o = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
        Courier c = courierService.findCourier(courierId);
        if (c == null) {
            throw new RuntimeException("Courier not found: " + courierId);
        }

        switch (dto.getStatus()) {
            case "COURIER_ASSIGNED":
                o.setCourier(c);
                break;
            case "COURIER_REJECTED":
                o.setCourier(null);
                o.addRejectedCourier(c);
                break;
            case "ON_THE_WAY":
            case "DELIVERED":
                // no extra entity changes
                break;
            default:
                throw new IllegalArgumentException("Unknown status: " + dto.getStatus());
        }

        o.setStatus(dto.getStatus());
        return orderRepository.save(o);
    }

}
