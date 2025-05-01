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
  private CourierInfo courier;          // null if none
  private CourierInfo assignedCourier;  // null if none

  @Data @NoArgsConstructor @AllArgsConstructor
  public static class CourierInfo {
    private Long id;
    private String firstname;
    private String lastname;
  }

  public RestaurantOrderDTO(com.example.UMAI.model.entity.Order o) {
    this.id              = o.getId();
    this.status          = o.getStatus();
    this.customerAddress = o.getCustomer().getAddress();
    this.totalPrice      = o.getTotalPrice();
    if (o.getCourier() != null) {
      this.courier = new CourierInfo(
        o.getCourier().getId(),
        o.getCourier().getFirstname(),
        o.getCourier().getLastname());
    }
    if (o.getAssignedCourier() != null) {
      this.assignedCourier = new CourierInfo(
        o.getAssignedCourier().getId(),
        o.getAssignedCourier().getFirstname(),
        o.getAssignedCourier().getLastname());
    }
  }
}
