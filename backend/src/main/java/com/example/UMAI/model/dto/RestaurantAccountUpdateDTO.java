package com.example.UMAI.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantAccountUpdateDTO {
    private String firstname;
    private String lastname;
    private String address;
    private String phoneNumber;
    private String email;
    private String password; // for update

    // no photo here—handled via MultipartFile
    // getters/setters
  }
