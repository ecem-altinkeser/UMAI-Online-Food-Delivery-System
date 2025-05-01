// src/main/java/com/example/UMAI/model/dto/RestaurantOrderDTO.java
package com.example.UMAI.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantOrderDTO {
  private Long id;
  private String status;
  private String customerAddress;
  private double totalPrice;
  private CourierInfo courier; // null if none
  private CourierInfo assignedCourier; // null if none

@Data
@NoArgsConstructor
@AllArgsConstructor
public static class CourierInfo {
  private Long id;
  private String firstname;
  private String lastname;
  private boolean available;

  // Constructor for (Long, String, String)
  public CourierInfo(Long id, String firstname, String lastname) {
    this.id = id;
    this.firstname = firstname;
    this.lastname = lastname;
    this.available = false; // Default value for available
  }
}

  public RestaurantOrderDTO(com.example.UMAI.model.entity.Order o) {
    this.id = o.getId();
    this.status = o.getStatus();
    this.customerAddress = o.getCustomer().getAddress();
    this.totalPrice = o.getTotalPrice();
    if (o.getCourier() != null) {
      this.courier = new CourierInfo(
          o.getCourier().getId(),
          o.getCourier().getFirstname(),
          o.getCourier().getLastname());
    }
    if (o.getAssignedCourier() != null) {
      var c = o.getAssignedCourier();
      this.assignedCourier = new CourierInfo(
          c.getId(),
          c.getFirstname(),
          c.getLastname(),
          c.isAvailable() // ← pass it through
      );
    }
  }
}
