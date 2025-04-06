package com.example.UMAI.model.entity;

import jakarta.persistence.*;
import java.util.List;


@Entity
@Table(name = "restaurant")
public class Restaurant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "restaurant_id", nullable = false)
    private Long id;

    @Column(name = "restaurant_name")
    private String restaurant_name;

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

    @OneToMany(mappedBy = "restaurant")
    private List<MenuItem> menuItems;

    @OneToMany(mappedBy = "restaurant")
    private List<Order> orders;

        // Constructors
        public Restaurant() {}

        public Restaurant(String email, String firstname, String lastname, String password) {
            this.firstname = firstname;
            this.lastname = lastname;
            this.password = password;
            this.email = email;
        }
    
        // Getters and Setters
        public Long getId() { return id; }
    
        public void setId(Long id) { this.id = id; }

        public String getEmail() { return email; }

        public void setEmail(String email) { this.email = email; }

        public String getPassword() { return password; }

        public void setPassword(String password) { this.password = password; }

        public String getRestaurantName() { return restaurant_name; }

        public void setRestaurantName(String restaurant_name) { this.restaurant_name = restaurant_name; }

        public String getFullName() { return firstname + " " + lastname; }

        public String getFirstname() { return firstname; }

        public void setFirstname(String firstname) { this.firstname = firstname; }

        public String getLastname() { return lastname; }

        public void setLastname(String lastname) { this.lastname = lastname; }
    
        public String getAddress() { return address; }
    
        public void setAddress(String address) { this.address = address; }
    
        public String getPhoneNumber() { return phoneNumber; }
    
        public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
    
        public List<MenuItem> getMenuItems() { return menuItems; }
    
        public void setMenuItems(List<MenuItem> menuItems) { this.menuItems = menuItems; }
    
        public List<Order> getOrders() { return orders; }
    
        public void setOrders(List<Order> orders) { this.orders = orders; }


}