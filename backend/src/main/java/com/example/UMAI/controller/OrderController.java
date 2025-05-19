package com.example.UMAI.controller;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
//import com.example.UMAI.model.entity.Payment;
//import com.example.UMAI.model.dto.PaymentDTO;
//import com.example.UMAI.service.interfaces.PaymentService;
//import java.time.LocalDateTime;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.UMAI.model.dto.OrderRequestDTO;
import com.example.UMAI.model.dto.TipRequestDTO;
import com.example.UMAI.model.dto.OrderItemRequestDTO;
import com.example.UMAI.model.dto.TipResponseDTO;
import com.example.UMAI.model.entity.Courier;
import com.example.UMAI.model.entity.Customer;
import com.example.UMAI.model.entity.MenuItem;
import com.example.UMAI.model.entity.Order;
import com.example.UMAI.model.entity.OrderItem;
//import com.example.UMAI.model.entity.Payment;
import com.example.UMAI.model.entity.Restaurant;
import com.example.UMAI.service.interfaces.CustomerService;
import com.example.UMAI.service.interfaces.MenuItemService;
import com.example.UMAI.service.interfaces.OrderService;
import com.example.UMAI.service.interfaces.RestaurantService;
import com.example.UMAI.service.interfaces.CourierService;

@RestController
@RequestMapping("/api/order")
@RequiredArgsConstructor
@CrossOrigin(origins = { "http://localhost:5174", "http://localhost:5173", "http://localhost:3000",
        "http://localhost:5173" })
public class OrderController {

    private final OrderService orderService;
    private final CustomerService customerService;
    private final RestaurantService restaurantService;
    private final MenuItemService menuItemService;
    private final CourierService courierService;
    // private final PaymentService paymentService;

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

    // order oluşturma artık böyle olacak!!!!!
    @PostMapping("/payment-process")
    public ResponseEntity<?> saveOrder(@RequestBody OrderRequestDTO orderRequestDTO) {
        System.out.println("Request received: " + orderRequestDTO);
        Customer customer = customerService.findCustomer(orderRequestDTO.getCustomerId());
        Restaurant restaurant = restaurantService.findRestaurant(orderRequestDTO.getRestaurantId());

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
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("Menu item cannot be found: " + itemDTO.getMenuItemId());
            }

            MenuItem menuItem = menuItemOpt.get();

            if (menuItem.getRestaurant() == null || !menuItem.getRestaurant().getId().equals(restaurant.getId())) {
                return ResponseEntity.badRequest()
                        .body("Menu item does not belong to the restaurant: " + menuItem.getName());
            }

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setMenuItem(menuItem);
            orderItem.setQuantity(itemDTO.getQuantity());

            orderItems.add(orderItem);
        }

        order.setItems(orderItems);
        order.calculateTotalPrice();

        // Save the order first
        Order savedOrder = orderService.saveOrder(order);
        // ****************************** */
        // Process payment based on payment details in the DTO
        if (orderRequestDTO.getPaymentDetails() != null) { // null check mi daha iyi boolean mı?
            /*
             * Payment payment = paymentService.processPayment(
             * orderRequestDTO.getPaymentDetails().getCardNumber(),
             * orderRequestDTO.getPaymentDetails().getCardholderName(),
             * orderRequestDTO.getPaymentDetails().getExpirationDate(),
             * orderRequestDTO.getPaymentDetails().getCvcCode(),
             * savedOrder
             * );
             */

            // Update order status after successful payment
            savedOrder.setPrepaid(true);
            savedOrder = orderService.saveOrder(savedOrder);
        }
        // ****************************** */
        return new ResponseEntity<>(savedOrder, HttpStatus.CREATED);
    }

    @DeleteMapping("/{id}/cancel")
    public ResponseEntity<?> cancelOrder(@PathVariable Long id) {
        Order order = orderService.findOrder(id);

        if (order == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Order not found");
        }

        // Sadece PENDING durumundaki siparişler iptal edilebilir
        if (!"PENDING".equals(order.getStatus())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Only orders in PENDING status can be cancelled");
        }

        // Siparişi sil
        orderService.deleteOrder(id);

        return ResponseEntity.ok().body("Order successfully cancelled");
    }


    
       //BURA KONTROL EDİLMELİ*****************************
    
    @PutMapping("/add-tip")
    public ResponseEntity<?> addTipToOrder(@RequestBody TipRequestDTO tipRequestDTO) {
        Order order = orderService.findOrder(tipRequestDTO.getOrderId());
        
        if (order == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Order not found");
        }
        
        // Only add tip to orders that have a courier and have been delivered
        if (order.getCourier() == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Order doesn't have an assigned courier");
        }
        
        if (!"DELIVERED".equals(order.getStatus())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Tip can only be added to delivered orders");
        }
        
        
        
        // Set the tip amount and save the order
        double tip =tipRequestDTO.getTipAmount();
        order.setTipAmount(tip);
        Order updatedOrder = orderService.saveOrder(order);

        Courier courier = order.getCourier();
        if (courier != null) {
            courierService.addTipToCourier(courier.getId(), tip); //bu olaya bak
        }
        
        return ResponseEntity.ok(new TipResponseDTO(updatedOrder));

    }
    
    // Get current tip amount for an order 
    @GetMapping("/{id}/tip")
    public ResponseEntity<TipResponseDTO> getTipAmount(@PathVariable Long id) {
        Order order = orderService.findOrder(id);
        
        if (order == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
        
        return ResponseEntity.ok(new TipResponseDTO(order));
    }




    //KURYE İÇİN EKSTRA GET YAPMALI MI?

}
