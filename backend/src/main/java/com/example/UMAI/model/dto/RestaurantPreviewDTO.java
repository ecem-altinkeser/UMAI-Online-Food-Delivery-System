package com.example.UMAI.model.dto;

import java.util.Base64;
import java.util.List;

import com.example.UMAI.model.entity.Cuisine;
import com.example.UMAI.model.entity.MenuItem;
import com.example.UMAI.model.entity.Restaurant;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantPreviewDTO {
    private Long id;
    private String restaurantName;
    private String photoBase64;       // may be null
    private String photoContentType;  // may be null
    private Double rating;
    private List<Cuisine> cuisines;
    private List<MenuItem> menuItems;
  
    public RestaurantPreviewDTO(Restaurant r) {
      this.id              = r.getId();
      this.restaurantName = r.getRestaurantName();
      this.rating = r.getRating();
      this.cuisines = r.getCuisines();
      this.menuItems = r.getMenuItems();
      if (r.getPhoto() != null) {
        this.photoBase64      = Base64.getEncoder().encodeToString(r.getPhoto());
        this.photoContentType = r.getPhotoContentType();
      }
    }
  }