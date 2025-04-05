package com.example.UMAI.model.entity;

import jakarta.persistence.*;
import java.util.List;


@Entity
@Table(name = "restaurant")
public class Restaurant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "address", nullable = false)
    private String address;

    @Column(name = "phone_number", nullable = false)
    private String phoneNumber;

    @Column(name = "email", nullable = false)
    private String email;

    @OneToMany(mappedBy = "restaurant")
    private List<Menu> menus;

    // Getters and Setters
    public Long getId() {
        return id;
    }
}