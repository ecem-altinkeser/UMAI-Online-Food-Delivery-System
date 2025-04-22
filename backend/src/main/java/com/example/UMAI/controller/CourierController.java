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
import java.util.Set;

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
        List<Order> orders = orderService.getOrdersForCourier(courierId);
        return ResponseEntity.ok(orders);
    }

    @PutMapping("/{courierId}/orders/{orderId}/accept")
    public ResponseEntity<?> acceptOrder(
            @PathVariable Long courierId,
            @PathVariable Long orderId) {
        Courier c = courierService.findCourier(courierId);
        if (c == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Courier not found");
        }
        Optional<Order> opt = orderService.getById(orderId);
        if (opt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Order not found");
        }
        Order o = opt.get();
        o.setCourier(c);
        o.setStatus("on the way");
        orderService.saveOrder(o);
        return ResponseEntity.ok(o);
    }

    @PutMapping("/{courierId}/orders/{orderId}/reject")
    public ResponseEntity<?> rejectOrder(
            @PathVariable Long courierId,
            @PathVariable Long orderIdLong) {
        Optional<Order> opt = orderService.getById(orderIdLong);
        if (opt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Order not found");
        }
        Courier rejectingCourier = courierService.findCourier(courierId);
        if (rejectingCourier == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Courier not found");
        }

        Order o = opt.get();
        o.setCourier(null);
        o.setStatus("being prepared");
        o.setRejectedBy(Set.of(rejectingCourier));
        orderService.saveOrder(o);
        return ResponseEntity.ok(o);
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
        Order o = opt.get();
        if (o.getCourier() == null || !o.getCourier().getId().equals(courierId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("You are not assigned to this order");
        }
        o.setStatus("delivered");
        orderService.saveOrder(o);
        return ResponseEntity.ok(o);
    }

}
