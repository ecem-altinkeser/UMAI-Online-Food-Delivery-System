package com.example.UMAI.controller;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.UMAI.model.dto.OrderRequestDTO;
import com.example.UMAI.model.dto.OrderItemRequestDTO;
import com.example.UMAI.model.entity.Customer;
import com.example.UMAI.model.entity.MenuItem;
import com.example.UMAI.model.entity.Order;
import com.example.UMAI.model.entity.OrderItem;
import com.example.UMAI.model.entity.Restaurant;
import com.example.UMAI.service.interfaces.CustomerService;
import com.example.UMAI.service.interfaces.MenuItemService;
import com.example.UMAI.service.interfaces.OrderService;
import com.example.UMAI.service.interfaces.RestaurantService;



@RestController
@RequestMapping("/api/order")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5174", "http://localhost:5173", "http://localhost:3000"})
public class OrderController {

    private final OrderService orderService;
    private final CustomerService customerService;
    private final RestaurantService restaurantService;
    private final MenuItemService menuItemService;

    @GetMapping("/all")
    public ResponseEntity<List<Order>> getAllOrders() {
        List<Order> orders = orderService.getAllOrders();
        return new ResponseEntity<>(orders, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        Order order = orderService.findOrder(id);
        if (order != null) {
            return new ResponseEntity<>(order, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<Order>> getOrdersByCustomer(@PathVariable Long customerId) {
        List<Order> orders = orderService.getOrdersByCustomerId(customerId);
        return new ResponseEntity<>(orders, HttpStatus.OK);
    }

    @PostMapping("/create")
    public ResponseEntity<?> createOrder(@RequestBody OrderRequestDTO orderRequestDTO) {
        System.out.println("Request geldi: " + orderRequestDTO);
        Customer customer = customerService.findCustomer(orderRequestDTO.getCustomerId());
        //GEREKLİLİĞİ VE SERVİCEDEN OPTİONAL DÖNMEYİŞİNİ SOR
        /*if (customerOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("The customer cannot be found.");
        }*/

        Restaurant restaurant = restaurantService.findRestaurant(orderRequestDTO.getRestaurantId());
        /*if (restaurantOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("The restaurant cannot be found.");
        }*/

        if (orderRequestDTO.getItems() == null || orderRequestDTO.getItems().isEmpty()) {
            return ResponseEntity.badRequest().body("Cart is empty");
        }

        Order order = new Order();
        order.setRestaurant(restaurant);
        order.setCustomer(customer);
        order.setOrderTime(LocalDateTime.now());
        order.setStatus("PENDING");

        List<OrderItem> orderItems = new ArrayList<>();

        for (OrderItemRequestDTO itemDTO : orderRequestDTO.getItems()) {
            Optional<MenuItem> menuItemOpt = menuItemService.findMenuItem(itemDTO.getMenuItemId());
            if (menuItemOpt.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Menu item cannot be found" + itemDTO.getMenuItemId());
            }

            MenuItem menuItem = menuItemOpt.get();

            if (menuItem.getRestaurant() == null || !menuItem.getRestaurant().getId().equals(restaurant.getId())) {
                return ResponseEntity.badRequest().body("Menu item does not belong to the restaurant" + menuItem.getName());
            }

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setMenuItem(menuItem);
            orderItem.setQuantity(itemDTO.getQuantity());

            orderItems.add(orderItem);
        }

        order.setItems(orderItems);
        order.calculateTotalPrice();

        Order savedOrder = orderService.saveOrder(order);
        return new ResponseEntity<>(savedOrder, HttpStatus.CREATED);
    }
}
