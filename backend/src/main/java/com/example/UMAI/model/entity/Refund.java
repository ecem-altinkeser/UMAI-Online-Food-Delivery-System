package com.example.UMAI.model.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "refunds")
public class Refund {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "refund_text")  //, nullable = false yapsam mı ???
    private String refundText;

    @Column(name = "status")
    private String status = "PENDING"; // PENDING, APPROVED, REJECTED
    
    @OneToOne
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;

    
}