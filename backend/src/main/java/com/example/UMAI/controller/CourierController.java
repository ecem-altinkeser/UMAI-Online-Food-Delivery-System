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
import java.util.List;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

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
            courierService.saveCourier(existingCustomer);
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
        List<Order> orders =  orderService.getAllOrders().stream()
        .filter(order -> "COURIER_ASSIGNED".equals(order.getStatus()) && 
                (order.getCourier().getId().equals(courierId)))
        .toList();
        
        return ResponseEntity.ok(orders);
    }

    // Kurye için gelen sipariş taleplerini alır (LOOKING_FOR_COURIER durumunda)
    @GetMapping("/{courierId}/order-requests")
    public ResponseEntity<?> getOrderRequests(@PathVariable Long courierId) {
        System.out.println("getOrderRequests çalıştı");

        Courier courier = courierService.findCourier(courierId);
        if (courier == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Courier not found");
        }
        
        // Kurye için henüz kabul edilmemiş sipariş isteklerini getir
        List<Order> orderRequests = orderService.getOrdersForCourier(courierId).stream()
                .filter(order -> "LOOKING_FOR_COURIER".equals(order.getStatus()))
                .toList();
    
        return ResponseEntity.ok(orderRequests);
    }

    @PutMapping("/{courierId}/order-requests/{orderId}/accept")
    public ResponseEntity<?> acceptOrder(
            @PathVariable Long courierId,
            @PathVariable Long orderId) {
        Courier courier = courierService.findCourier(courierId);
        if (courier == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Courier not found");
        }
        
        Optional<Order> opt = orderService.getById(orderId);
        if (opt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Order not found");
        }
        
        Order order = opt.get();
        
        // Sipariş kabul edilebilir durumda mı kontrol et
        if (!"LOOKING_FOR_COURIER".equals(order.getStatus())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Order is not in LOOKING_FOR_COURIER status");
        }
        
        /*/ Kurye bu siparişi daha önce reddetmiş mi? Zaten status check ediliyor
        if (order.getRejectedBy() != null && order.getRejectedBy().getId().equals(courierId)) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("You have previously rejected this order");
        }
        */
        
        // Siparişi kabul et
        //order.setCourier(courier); zaten yapıldı
        order.setStatus("COURIER_ASSIGNED");
        Order updatedOrder = orderService.saveOrder(order);
        
        return ResponseEntity.ok(updatedOrder);
    }

    @PutMapping("/{courierId}/order-requests/{orderId}/reject")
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
        order.setCourier(null);
        order.setStatus("COURIER_REJECTED");
        order.addRejectedCourier(rejectingCourier);
        Order updatedOrder = orderService.saveOrder(order);
        
        return ResponseEntity.ok(updatedOrder);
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
        Order updatedOrder = orderService.saveOrder(order);
        
        return ResponseEntity.ok(updatedOrder);
    }
}