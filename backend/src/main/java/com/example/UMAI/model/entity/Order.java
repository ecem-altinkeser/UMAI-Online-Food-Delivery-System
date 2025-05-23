package com.example.UMAI.model.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "orders") // 'order' is a reserved SQL word, so we rename the table
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "order_time")
    private LocalDateTime orderTime;

    @Column(name = "status")
    private String status;

    // müsterinin sipariş vermeden önce mi ödediğini yoksa kapıda mı ödeyeceğini
    // kontrol etmek için paid statuse gerek yok
    @Column(name = "prepaid")
    private boolean prepaid = false;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @ManyToOne
    @JoinColumn(name = "restaurant_id")
    private Restaurant restaurant;

    @ManyToOne
    @JoinColumn(name = "courier_id")
    private Courier courier;

    @ManyToOne
    @JoinColumn(name = "assigned_courier_id")
    private Courier assignedCourier;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference
    private List<OrderItem> items;

    @OneToOne(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private Review review; // Changed from List<Review> to Review since one order has max one review

    @OneToOne(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private Payment payment;

    @Column(name = "total_price")
    private Double totalPrice; // Total price of the order

    @Column(name = "is_refund_requested")
    private Boolean isRefundRequested = false;

    
    @OneToOne(mappedBy = "order") //emin değilim
    private Refund refund;


    @Column(name = "tip_amount")
    private Double tipAmount = 0.0; 



    @ManyToMany
    @JoinTable(name = "order_rejected_by", joinColumns = @JoinColumn(name = "order_id"), inverseJoinColumns = @JoinColumn(name = "courier_id"))
    private List<Courier> rejectedBy = new ArrayList<>();

    public void addRejectedCourier(Courier courier) {
        if (!rejectedBy.contains(courier)) {
            rejectedBy.add(courier);
        }
    }

    public void calculateTotalPrice() {
        this.totalPrice = items.stream()
                .mapToDouble(item -> item.getMenuItem().getDiscountedPrice() * item.getQuantity())
                .sum();
    }
}