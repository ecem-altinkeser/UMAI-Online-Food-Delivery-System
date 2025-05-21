package com.example.UMAI.controller;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import com.example.UMAI.service.interfaces.CourierService;
import lombok.RequiredArgsConstructor;
import com.example.UMAI.model.entity.Courier;
import com.example.UMAI.model.entity.Order;
import com.example.UMAI.service.interfaces.OrderService;
import java.util.Optional;
import java.util.stream.Collectors;
import java.util.List;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import com.example.UMAI.model.dto.CourierAvailabilityDTO;
import com.example.UMAI.model.dto.OrderResponseDTO;
import java.util.Map;

@RestController
@RequestMapping("/api/courier")
@CrossOrigin(origins = { "http://localhost:5174", "http://localhost:5173" })
@RequiredArgsConstructor
public class CourierController {
    private final CourierService courierService;
    private final OrderService orderService;

    @GetMapping("/all")
    public ResponseEntity<List<Courier>> getCouriers() {
        List<Courier> couriers = courierService.fetchAllCouriers();
        List<Courier> availableCouriers = couriers.stream()
                .filter(c -> c.getStatus().equals("available"))
                .toList();
        return new ResponseEntity<>(availableCouriers, HttpStatus.OK);
    }

    @GetMapping("/all/{id}")
    public ResponseEntity<Courier> getCourierById(@PathVariable Long id) {
        Courier courier = courierService.findCourier(id);
        if (courier != null) {
            return new ResponseEntity<>(courier, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @PutMapping("/update")
    public ResponseEntity<?> updateCourier(@RequestBody Courier courier) {
        Courier existingCustomer = courierService.findCourier(courier.getId());

        if (existingCustomer != null) {
            if (courier.getFirstname() != null) {
                existingCustomer.setFirstname(courier.getFirstname());
            }
            if (courier.getLastname() != null) {
                existingCustomer.setLastname(courier.getLastname());
            }
            if (courier.getPhoneNumber() != null) {
                existingCustomer.setPhoneNumber(courier.getPhoneNumber());
            }
            if (courier.getEmail() != null) {
                existingCustomer.setEmail(courier.getEmail());
            }
            if (courier.getPassword() != null) {
                existingCustomer.setPassword(courier.getPassword());
            }
            if (courier.getStatus() != null) {
                existingCustomer.setStatus(courier.getStatus());
            }
            courierService.updateCourier(existingCustomer);
            return ResponseEntity.ok(existingCustomer);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Courier not found");
        }
    }

    @GetMapping("/{courierId}/orders")
    public ResponseEntity<?> getOrdersForCourier(@PathVariable Long courierId) {
        Courier c = courierService.findCourier(courierId);
        if (c == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Courier not found");
        }
        List<Order> orders = orderService.getAllOrders().stream()
                .filter(order -> "COURIER_ASSIGNED".equals(order.getStatus())
                        || "ON_THE_WAY".equals(order.getStatus())
                                && (order.getCourier().getId().equals(courierId)))
                .toList();

        return ResponseEntity.ok(orders);
    }

    // Kurye için gelen sipariş taleplerini alır (LOOKING_FOR_COURIER durumunda)
    @GetMapping("/{courierId}/order-requests")
    public ResponseEntity<?> getOrderRequests(@PathVariable Long courierId) {
        Courier courier = courierService.findCourier(courierId);
        if (courier == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Courier not found");
        }

        // Kurye için henüz kabul edilmemiş sipariş isteklerini getir
        /*
         * List<Order> orderRequests =
         * orderService.getOrdersForCourier(courierId).stream()
         * .filter(order -> "LOOKING_FOR_COURIER".equals(order.getStatus()))
         * .toList();
         */

        List<OrderResponseDTO> dtos = orderService.getAllOrders().stream()
                .filter(o -> "LOOKING_FOR_COURIER".equals(o.getStatus()) &&
                        o.getAssignedCourier().getId().equals(courierId))
                .map(OrderResponseDTO::new)
                .toList();
        return ResponseEntity.ok(dtos);
    }

    // DELIVERED ORDER ÇEKILECEK FRONTENDDEN TIPI GÖRMEK IÇIN
    @GetMapping("/{courierId}/delivered-orders")
    public ResponseEntity<?> getDeliveredOrders(@PathVariable Long courierId) {
        Courier courier = courierService.findCourier(courierId);
        if (courier == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Courier not found");
        }

        List<OrderResponseDTO> dtos = orderService.getAllOrders().stream()
                .filter(o -> "DELIVERED".equals(o.getStatus()) &&
                        o.getCourier() != null &&
                        o.getCourier().getId().equals(courierId))
                .map(OrderResponseDTO::new)
                .toList();

        return ResponseEntity.ok(dtos);
    }

    @PutMapping("/{courierId}/orders/{orderId}/accept")
    public ResponseEntity<?> acceptOrder(
            @PathVariable Long courierId,
            @PathVariable Long orderId) {

        Courier courier = courierService.findCourier(courierId);
        if (courier == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Courier not found");
        }

        Optional<Order> opt = orderService.getById(orderId);
        if (opt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Order not found");
        }

        Order order = opt.get();

        if (!"LOOKING_FOR_COURIER".equals(order.getStatus())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Order is not in LOOKING_FOR_COURIER status");
        }

        // Sadece assignedCourier olan kişi kabul edebilir
        if (order.getCourier() != null || !order.getAssignedCourier().getId().equals(courierId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("You are not assigned to this order");
        }

        /*
         * / Kurye bu siparişi daha önce reddetmiş mi? Zaten status check ediliyor
         * if (order.getRejectedBy() != null &&
         * order.getRejectedBy().getId().equals(courierId)) {
         * return ResponseEntity.status(HttpStatus.BAD_REQUEST)
         * .body("You have previously rejected this order");
         * }
         */

        // Siparişi kabul et
        order.setCourier(courier);
        order.setAssignedCourier(null); // Temizle
        order.setStatus("COURIER_ASSIGNED");
        Order updated = orderService.saveOrder(order);
        return ResponseEntity.ok(new OrderResponseDTO(updated));

    }

    @PutMapping("/{courierId}/orders/{orderId}/reject")
    public ResponseEntity<?> rejectOrder(
            @PathVariable Long courierId,
            @PathVariable Long orderId) {
        Optional<Order> opt = orderService.getById(orderId);
        if (opt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Order not found");
        }

        Courier rejectingCourier = courierService.findCourier(courierId);
        if (rejectingCourier == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Courier not found");
        }

        Order order = opt.get();

        // Sadece LOOKING_FOR_COURIER durumundaki siparişler reddedilebilir
        if (!"LOOKING_FOR_COURIER".equals(order.getStatus())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Order is not in LOOKING_FOR_COURIER status");
        }

        // Siparişi reddet ve durumunu COURIER_REJECTED olarak güncelle
        order.setAssignedCourier(null);
        order.setStatus("CONFIRMED");
        order.addRejectedCourier(rejectingCourier);
        Order updated = orderService.saveOrder(order);
        return ResponseEntity.ok(new OrderResponseDTO(updated));

    }

    @PutMapping("/{courierId}/orders/{orderId}/delivered")
    public ResponseEntity<?> deliverOrder(
            @PathVariable Long courierId,
            @PathVariable Long orderId) {
        Optional<Order> opt = orderService.getById(orderId);
        if (opt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Order not found");
        }

        Order order = opt.get();
        if (order.getCourier() == null || !order.getCourier().getId().equals(courierId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("You are not assigned to this order");
        }

        // Sadece ON_THE_WAY durumundaki siparişler teslim edilebilir
        if (!"ON_THE_WAY".equals(order.getStatus())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Order is not in ON_THE_WAY status");
        }

        order.setStatus("DELIVERED");
        Order updated = orderService.saveOrder(order);
        return ResponseEntity.ok(new OrderResponseDTO(updated));

    }

    @PutMapping("/{courierId}/availability")
    public ResponseEntity<?> setAvailability(@PathVariable Long courierId, @RequestBody CourierAvailabilityDTO dto) {
        if (!courierId.equals(dto.getCourierId())) {
            return ResponseEntity.badRequest().build();
        }

        Courier c = courierService.findCourier(courierId);
        if (c == null) {
            return ResponseEntity.notFound().build();
        }

        c.setAvailable(dto.isAvailable());
        courierService.updateCourier(c);

        // return the new availability
        Map<String, Boolean> resp = Map.of("available", c.isAvailable());
        return ResponseEntity.ok(resp);
    }

    @GetMapping("/{courierId}/availability")
    public ResponseEntity<?> getAvailability(@PathVariable Long courierId) {
        Courier c = courierService.findCourier(courierId);
        if (c == null)
            return ResponseEntity.notFound().build();
        return ResponseEntity.ok(c.isAvailable());
    }

    @PutMapping("/{courierId}/orders/{orderId}/on-the-way")
    public ResponseEntity<?> startDelivery(
            @PathVariable Long courierId,
            @PathVariable Long orderId) {

        // 1) Verify courier exists
        Courier courier = courierService.findCourier(courierId);
        if (courier == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Courier not found");
        }

        // 2) Load the order
        Optional<Order> opt = orderService.getById(orderId);
        if (opt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Order not found");
        }
        Order order = opt.get();

        // 3) Make sure this courier is assigned and status is COURIER_ASSIGNED
        if (order.getCourier() == null || !order.getCourier().getId().equals(courierId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("You are not assigned to this order");
        }
        if (!"COURIER_ASSIGNED".equals(order.getStatus())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Order must be in COURIER_ASSIGNED status");
        }

        // 4) Update status and save
        order.setStatus("ON_THE_WAY");
        Order updated = orderService.saveOrder(order);
        return ResponseEntity.ok(new OrderResponseDTO(updated));

    }

    @GetMapping("/{courierId}/total-tip")
    public ResponseEntity<Double> getTotalTip(@PathVariable Long courierId) {
        double total = orderService.getAllOrders().stream()
                .filter(o -> o.getCourier() != null &&
                        o.getCourier().getId().equals(courierId) &&
                        o.getTipAmount() > 0) // null hatası olmaz
                .mapToDouble(Order::getTipAmount)
                .sum();

        return ResponseEntity.ok(total);
    }

}