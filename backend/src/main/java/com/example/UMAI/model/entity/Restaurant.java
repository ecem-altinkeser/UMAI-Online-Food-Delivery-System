package com.example.UMAI.model.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.Instant;
import java.util.Collection;
import java.util.List;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.example.UMAI.model.enums.Role;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "restaurant")
public class Restaurant implements UserDetails {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "restaurant_id", nullable = false)
    private Long id;

    @Column(name = "restaurant_name")
    private String restaurantName;

    @Column(name = "firstname", nullable = false)
    private String firstname;

    @Column(name = "lastname", nullable = false)
    private String lastname;

    @Column(name = "address")
    private String address;

    @Column(name = "phone_number")
    private String phoneNumber;

    @Column(name = "email", nullable = false)
    private String email;

    @Column(name = "password", nullable = false)
    private String password;

     // Changed to Double (nullable) to handle restaurants without any ratings
    @Column(name = "rating")
    private Double rating=null;

    @Column(name = "status", nullable = false)
    private String status;

    @Column(name = "isBanned", nullable = false)
    private Boolean isBanned;

    @Column(name = "total_rating_points")
    private Integer totalRatingPoints = 0;

    @Column(name = "rating_count") 
    private Integer ratingCount = 0;


    @OneToMany(mappedBy = "restaurant", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<MenuItem> menuItems;

    @OneToMany(mappedBy = "restaurant", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<Order> orders;

    @OneToMany(mappedBy = "restaurant", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<Review> reviews;

    @Column(name = "reset_password_token", unique = true)
    private String resetPasswordToken;

    @Column(name = "reset_password_expires_at")
    private Instant resetPasswordExpiresAt;

    @Enumerated(EnumType.STRING)
    private Role role = Role.RESTAURANT;
    
    @ManyToMany
    @JoinTable(
        name = "restaurant_cuisine",
        joinColumns = @JoinColumn(name = "restaurant_id"),
        inverseJoinColumns = @JoinColumn(name = "cuisine_id")
    )
    private List<Cuisine> cuisines;

    @Lob
    @Column(name = "photo"
    , columnDefinition = "MEDIUMBLOB")
    private byte[] photo;
  
    @Column(name = "photo_content_type")
    private String photoContentType;

    @Override
    public String getUsername() {
        return email;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_CUSTOMER"));
    }


    public String getFullName() { return firstname + " " + lastname; }
}