package com.example.UMAI.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantAccountDTO {
    private Long id;
    private String firstname;
    private String lastname;
    private String address;
    private String phoneNumber;
    private String email;
    private String photoBase64;      // for GET
    private String photoContentType; // for GET
    private String restaurantName;  // for GET
    private String password;        // for update
  
    // ctor from Restaurant entity, plus getters/setters
  }
