package com.example.UMAI.model.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MenuItemDTO {

    private Long id; // <-- Add this line for MenuItem ID

    @NotBlank(message = "Menu item name is required")
    private String name;

    private String description;

    @NotNull(message = "Price is required")
    @DecimalMin(value = "0.00", inclusive = true, message = "Price must be a non-negative number")
    private Double price;

    @NotNull(message = "Price is required")
    @DecimalMin(value = "0.00", inclusive = true, message = "Price must be a non-negative number")
    private Double discountedPrice;

    @NotBlank(message = "Category is required")
    private String category;

    @NotNull(message = "Restaurant ID is required")
    private Long restaurantId;

    private String image;
}