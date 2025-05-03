package com.example.UMAI.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.UMAI.service.interfaces.RestaurantService;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PutMapping;
import com.example.UMAI.service.interfaces.OrderService;
import com.example.UMAI.service.interfaces.CourierService;
import com.example.UMAI.model.entity.Courier;
import com.example.UMAI.model.entity.Order;
import com.example.UMAI.model.dto.OrderStatusUpdateDTO;
import com.example.UMAI.model.dto.RestaurantAccountDTO;
import com.example.UMAI.model.dto.RestaurantAccountUpdateDTO;
import com.example.UMAI.model.dto.RestaurantOrderDTO;
import com.example.UMAI.model.dto.RestaurantPreviewDTO;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import com.example.UMAI.model.entity.Restaurant;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PathVariable;
import java.util.Base64;
import org.springframework.http.MediaType;

@RestController
@RequestMapping("/api/restaurant")
@RequiredArgsConstructor
@CrossOrigin(origins = { "http://localhost:5174", "http://localhost:5173" })
public class RestaurantController {
    private final RestaurantService restaurantService;
    private final OrderService orderService;
    private final CourierService courierService;

    @GetMapping("/all")
    public ResponseEntity<List<RestaurantPreviewDTO>> getRestaurants() {
        var all = restaurantService.fetchAllRestaurants().stream()
                .filter(r -> "registered".equals(r.getStatus()) && !r.getIsBanned())
                .map(RestaurantPreviewDTO::new)
                .toList();
        return ResponseEntity.ok(all);
    }

    @GetMapping("/all/{id}")
    public ResponseEntity<RestaurantPreviewDTO> getRestaurantById(@PathVariable Long id) {
        var r = restaurantService.findRestaurant(id);
        if (r == null)
            return ResponseEntity.notFound().build();
        return ResponseEntity.ok(new RestaurantPreviewDTO(r));
    }

    // updates restaurant information
    @GetMapping("/update")
    public ResponseEntity<?> updateRestaurant(@RequestBody Restaurant restaurant) {
        Restaurant existingRestaurant = restaurantService.findRestaurant(restaurant.getId());
        if (existingRestaurant != null) {
            if (restaurant.getFirstname() != null) {
                existingRestaurant.setFirstname(restaurant.getFirstname());
            }
            if (restaurant.getLastname() != null) {
                existingRestaurant.setLastname(restaurant.getLastname());
            }
            if (restaurant.getAddress() != null) {
                existingRestaurant.setAddress(restaurant.getAddress());
            }
            if (restaurant.getPhoneNumber() != null) {
                existingRestaurant.setPhoneNumber(restaurant.getPhoneNumber());
            }
            if (restaurant.getEmail() != null) {
                existingRestaurant.setEmail(restaurant.getEmail());
            }
            restaurantService.saveRestaurant(existingRestaurant);
            return ResponseEntity.ok(existingRestaurant);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Restaurant not found");
        }
    }

    // Get all orders for a specific restaurant
    @GetMapping("/{restaurantId}/orders")
    public ResponseEntity<List<RestaurantOrderDTO>> getRestaurantOrders(@PathVariable Long restaurantId) {
        Restaurant r = restaurantService.findRestaurant(restaurantId);
        if (r == null)
            return ResponseEntity.notFound().build();

        List<RestaurantOrderDTO> dtos = orderService
                .getOrdersByRestaurantId(restaurantId)
                .stream()
                .map(RestaurantOrderDTO::new)
                .toList();

        return ResponseEntity.ok(dtos);
    }

    // Cancel an order
    @DeleteMapping("/{restaurantId}/orders/{orderId}/cancel")
    public ResponseEntity<?> cancelOrder(@PathVariable Long restaurantId, @PathVariable Long orderId) {
        Restaurant restaurant = restaurantService.findRestaurant(restaurantId);
        if (restaurant == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Restaurant not found");
        }

        Order order = orderService.findOrder(orderId);
        if (order == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Order not found");
        }

        // Verify the order belongs to this restaurant
        if (!order.getRestaurant().getId().equals(restaurantId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("This order does not belong to your restaurant");
        }

        // Verify the order can be canceled (only PENDING orders can be canceled bu
        // restaurant için saçma
        /*
         * if (!"PENDING".equals(order.getStatus())) {
         * return ResponseEntity.status(HttpStatus.BAD_REQUEST)
         * .body("Only PENDING orders can be canceled. This order is " +
         * order.getStatus());
         * }
         */

        // Cancel the order
        order.setStatus("CANCELED"); // silme işlemine pending gitmemesi için
        orderService.deleteOrder(orderId);
        return ResponseEntity.ok().body("Order successfully canceled");
    }

    // Update order status
    @PutMapping("/{restaurantId}/orders/{orderId}/status")
    public ResponseEntity<?> updateOrderStatus(
            @PathVariable Long restaurantId,
            @PathVariable Long orderId,
            @RequestBody OrderStatusUpdateDTO statusUpdateDTO) {

        Restaurant restaurant = restaurantService.findRestaurant(restaurantId);

        if (restaurant == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Restaurant not found");
        }

        Order order = orderService.findOrder(orderId);

        if (order == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Order not found");
        }

        // Verify the order belongs to this restaurant
        if (!order.getRestaurant().getId().equals(restaurantId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("This order does not belong to your restaurant");
        }

        // Validation for order status transitions
        // Validation for order status transitions
        String currentStatus = order.getStatus();
        String newStatus = statusUpdateDTO.getStatus();

        // Check if the status transition is valid
        if (!isValidStatusTransition(currentStatus, newStatus)) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Invalid status transition from " + currentStatus + " to " + newStatus);
        }

        // Update the order status
        order.setStatus(newStatus);
        Order updatedOrder = orderService.saveOrder(order);

        RestaurantOrderDTO dto = new RestaurantOrderDTO(updatedOrder);
        return ResponseEntity.ok(dto);

    }

    // Helper method to check if a status transition is valid
    private boolean isValidStatusTransition(String currentStatus, String newStatus) {
        // Define valid transitions based on your business logic
        // LOOKING FOR COURUIER STATUSU KURYE ATA BUTONUNA TIKLAYINCA OLUR SIPARISI
        // KURYE ATANDI STATUSUNU VEREN KURYEDIR
        switch (currentStatus) {
            case "PENDING":
                return newStatus.equals("CONFIRMED") || newStatus.equals("CANCELED");
            case "CONFIRMED":
                return newStatus.equals("LOOKING_FOR_COURIER") || newStatus.equals("CANCELED");
            case "COURIER_REJECTED":
                return newStatus.equals("LOOKING_FOR_COURIER") || newStatus.equals("CANCELED");
            case "COURIER_ASSIGNED":
                return newStatus.equals("PREPARING");
            case "PREPARING":
                return newStatus.equals("READY_FOR_PICKUP");
            case "READY_FOR_PICKUP":
                return newStatus.equals("ON_THE_WAY");
            default:
                System.out.println(String.format("Invalid transition: current status: %s", currentStatus));
                return false; // Invalid transition

            // KURYE ASSIGN EDİLDİKTEN SONRA YAPILACAK TRANSITONLAR???
            // TRANSITION KONTROLDE HATA ÇIKABİLİR

        }

    }

    // Belirli bir sipariş için uygun kuryeleri getirir (available ve siparişi daha
    // önce reddetmemiş olanlar)
    @GetMapping("/{restaurantId}/orders/{orderId}/available-couriers")
    public ResponseEntity<?> getAvailableCouriersForOrder(@PathVariable Long restaurantId, @PathVariable Long orderId) {
        Restaurant restaurant = restaurantService.findRestaurant(restaurantId);
        if (restaurant == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Restaurant not found");
        }

        Order order = orderService.findOrder(orderId);
        if (order == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Order not found");
        }

        // Verify the order belongs to this restaurant
        if (!order.getRestaurant().getId().equals(restaurantId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("This order does not belong to your restaurant");
        }

        // Verify order status is valid for courier assignment
        if (!"COURIER_REJECTED".equals(order.getStatus()) && !"CONFIRMED".equals(order.getStatus())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Order status must be COURIER_REJECTED or CONFIRMED to assign a courier");
        }

        // Get available couriers that have not rejected this order
        List<Courier> allCouriers = courierService.fetchAllCouriers();

        // 2) Now filter out:
        List<Courier> filtered = allCouriers.stream()
                // a) only if available == true (guard against null)
                .filter(c -> Boolean.TRUE.equals(c.isAvailable()))
                // b) has not rejected this order (guard against null rejectedBy list)
                .filter(c -> {
                    var rejected = order.getRejectedBy();
                    return rejected == null
                            || rejected.stream().noneMatch(r -> r.getId().equals(c.getId()));
                })
                .toList();

        List<RestaurantOrderDTO.CourierInfo> dtoList = filtered.stream()
                .map(c -> new RestaurantOrderDTO.CourierInfo(
                        c.getId(), c.getFirstname(), c.getLastname()))
                .toList();

        return ResponseEntity.ok(dtoList);
    }

    // Sipariş için kurye atama
    @PutMapping("/{restaurantId}/orders/{orderId}/assign-courier/{courierId}")
    public ResponseEntity<?> assignCourierToOrder(
            @PathVariable Long restaurantId,
            @PathVariable Long orderId,
            @PathVariable Long courierId) {

        Restaurant restaurant = restaurantService.findRestaurant(restaurantId);
        if (restaurant == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Restaurant not found");
        }

        Order order = orderService.findOrder(orderId);
        if (order == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Order not found");
        }

        // Verify the order belongs to this restaurant
        if (!order.getRestaurant().getId().equals(restaurantId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("This order does not belong to your restaurant");
        }

        // Verify order status is valid for courier assignment
        if (!"COURIER_REJECTED".equals(order.getStatus()) && !"CONFIRMED".equals(order.getStatus())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Order status must be COURIER_REJECTED or CONFIRMED to assign a courier");
        }

        Courier courier = courierService.findCourier(courierId);
        if (courier == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Courier not found");
        }

        // Verify courier is available
        if (!courier.isAvailable()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Selected courier is not available");
        }

        // Verify courier hasn't rejected this order previously
        // Verify courier hasn't rejected this order previously
        boolean isRejected = order.getRejectedBy().stream()
                .anyMatch(rejectedCourier -> rejectedCourier.getId().equals(courierId));

        if (order.getRejectedBy() != null && isRejected) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("This courier has previously rejected this order");
        }

        // Assign courier and update status to LOOKING_FOR_COURIER
        // Not setting the courier yet, as the courier must first accept the assignment
        // Assign courier and update status to LOOKING_FOR_COURIER
        order.setAssignedCourier(courier);
        order.setStatus("LOOKING_FOR_COURIER");
        Order updatedOrder = orderService.saveOrder(order);

        RestaurantOrderDTO dto = new RestaurantOrderDTO(updatedOrder);
        return ResponseEntity.ok(dto);
    }

    @GetMapping("/{restaurantId}/account")
    public ResponseEntity<RestaurantAccountDTO> getAccount(@PathVariable Long restaurantId) {
        var r = restaurantService.findRestaurant(restaurantId);
        if (r == null)
            return ResponseEntity.notFound().build();
        String base64 = r.getPhoto() != null
                ? Base64.getEncoder().encodeToString(r.getPhoto())
                : null;
        var dto = new RestaurantAccountDTO(
                r.getId(), r.getFirstname(), r.getLastname(),
                r.getAddress(), r.getPhoneNumber(), r.getEmail(),
                base64, r.getPhotoContentType(), r.getRestaurantName(), r.getPassword());
        return ResponseEntity.ok(dto);
    }

    @PutMapping(path = "/{restaurantId}/account/update", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<RestaurantAccountDTO> updateAccount(
            @PathVariable Long restaurantId,
            @RequestPart("data") RestaurantAccountUpdateDTO data,
            @RequestPart(value = "photo", required = false) MultipartFile photo) throws IOException {
        var r = restaurantService.findRestaurant(restaurantId);
        if (r == null)
            return ResponseEntity.notFound().build();

        // update fields
        r.setFirstname(data.getFirstname());
        r.setLastname(data.getLastname());
        r.setAddress(data.getAddress());
        r.setPhoneNumber(data.getPhoneNumber());
        r.setEmail(data.getEmail());

        if (photo != null && !photo.isEmpty()) {
            r.setPhoto(photo.getBytes());
            r.setPhotoContentType(photo.getContentType());
        }

        restaurantService.updateRestaurant(r);

        // return updated DTO
        String base64 = r.getPhoto() != null
                ? Base64.getEncoder().encodeToString(r.getPhoto())
                : null;
        var dto = new RestaurantAccountDTO(
                r.getId(), r.getFirstname(), r.getLastname(),
                r.getAddress(), r.getPhoneNumber(), r.getEmail(),
                base64, r.getPhotoContentType(), r.getRestaurantName(), r.getPassword());
        return ResponseEntity.ok(dto);
    }

    @DeleteMapping("/{restaurantId}/delete")
    public ResponseEntity<?> deleteRestaurant(@PathVariable Long restaurantId) {
        Restaurant r = restaurantService.findRestaurant(restaurantId);
        if (r == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Restaurant not found");
        }
        restaurantService.deleteRestaurant(restaurantId);
        return ResponseEntity.ok().body("Restaurant deleted");
    }

}
