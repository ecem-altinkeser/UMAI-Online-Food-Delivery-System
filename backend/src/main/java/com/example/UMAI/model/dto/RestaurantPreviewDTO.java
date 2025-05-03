package com.example.UMAI.model.dto;

import java.util.Base64;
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
  
    public RestaurantPreviewDTO(Restaurant r) {
      this.id              = r.getId();
      this.restaurantName = r.getRestaurantName();
      if (r.getPhoto() != null) {
        this.photoBase64      = Base64.getEncoder().encodeToString(r.getPhoto());
        this.photoContentType = r.getPhotoContentType();
      }
    }
  }