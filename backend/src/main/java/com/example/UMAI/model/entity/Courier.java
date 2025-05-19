package com.example.UMAI.model.entity;

import java.time.Instant;
import java.util.HashSet;
import java.util.List;
import com.example.UMAI.model.enums.Role;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.Set;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name="courier")
public class Courier {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "courier_id", nullable = false)
    private Long id;

    @Column(name = "firstname", nullable = false)
    private String firstname;

    @Column(name = "lastname", nullable = false)
    private String lastname;

    @Column(name = "phone_number")
    private String phoneNumber;

    @Column(name = "vehicle_type")
    private String vehicleType;

    @Column(name = "email", nullable = false, unique = true)
    private String email;

    @Column(name = "password", nullable = false)
    private String password;

    @Column(name = "available", nullable = false)
    private boolean available = false;

    @Column(name = "status", nullable = false)
    private String status;
    
    @Column(name = "isBanned", nullable = false)
    private Boolean isBanned;

    @OneToMany(mappedBy = "courier", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<Order> orders;

    @OneToMany(mappedBy = "courier", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<Review> reviews;

    @Column(name = "reset_password_token", unique = true)
    private String resetPasswordToken;

    @Column(name = "reset_password_expires_at")
    private Instant resetPasswordExpiresAt;

    @ManyToMany(mappedBy = "rejectedBy")
    @JsonIgnore
    private Set<Order> rejectedOrders = new HashSet<>();

    @Enumerated(EnumType.STRING)
    private Role role = Role.COURIER;

    @Column(name = "total_tip_gain")
    private double totalGain=0.0;

    public String getFullName() {
        return firstname + " " + lastname;
    }
}