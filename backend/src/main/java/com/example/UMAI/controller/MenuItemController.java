package com.example.UMAI.controller;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import java.util.stream.Collectors;
import com.example.UMAI.model.dto.MenuItemDTO;
import com.example.UMAI.model.entity.MenuItem;
import com.example.UMAI.service.interfaces.MenuItemService;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import java.io.IOException;
import java.util.Base64;
import java.util.List;
import java.util.Optional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("/api/menu-items")
@RequiredArgsConstructor
@CrossOrigin(origins = { "http://localhost:5174", "http://localhost:5173" })
public class MenuItemController {

    @Autowired
    private MenuItemService menuItemService;

    @PostMapping("/add-menu-item")
    public ResponseEntity<?> addMenuItem(
        @RequestParam("name") String name,
        @RequestParam("price") Double price,
        @RequestParam("category") String category,
        @RequestParam("description") String description,
        @RequestParam("restaurantId") Long restaurantId,
        @RequestParam(value = "image", required = false) MultipartFile imageFile) {

        MenuItem newMenuItem = menuItemService.addMenuItem(name, price, category, description, restaurantId, imageFile);
        return ResponseEntity.ok(newMenuItem);
    }

    @PutMapping("/update")
    public ResponseEntity<?> updateMenuItem(
        @RequestParam("id") Long id,
        @RequestParam("name") String name,
        @RequestParam("price") Double price,
        @RequestParam("category") String category,
        @RequestParam("description") String description,
        @RequestParam(value = "image", required = false) MultipartFile image) {

        Optional<MenuItem> existingItem = menuItemService.findMenuItem(id);

        if (existingItem.isPresent()) {
            MenuItem oldItem = existingItem.get();
            if (name != null) {
                oldItem.setName(name);
            }
            if (description != null) {
                oldItem.setDescription(description);
            }
            if (price > 0) {
                oldItem.setPrice(price);
            }
            if (category != null) {
                oldItem.setCategory(category);
            }
            if (image != null && !image.isEmpty()) {
                try {
                    byte[] imageData = image.getBytes();
                    oldItem.setImage(imageData);
                } catch (IOException e) {
                }
            }
            menuItemService.saveMenuItem(oldItem);
            return ResponseEntity.ok(oldItem);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Menu item not found.");
        }
    }

    @GetMapping("/restaurant/{restaurantId}")
    public ResponseEntity<List<MenuItemDTO>> getMenuItemsByRestaurantId(@PathVariable Long restaurantId) {
        List<MenuItemDTO> menuItemDTOs = menuItemService.findByRestaurant(restaurantId).stream()
            .map(menuItem -> {
                String base64Image = null;
                if (menuItem.getImage() != null) {
                    base64Image = Base64.getEncoder().encodeToString(menuItem.getImage());
                }

                return new MenuItemDTO(
                    menuItem.getId(),
                    menuItem.getName(),
                    menuItem.getDescription(),
                    menuItem.getPrice(),
                    menuItem.getDiscountedPrice(),
                    menuItem.getCategory(),
                    menuItem.getRestaurant().getId(),
                    base64Image
                );
            })
            .collect(Collectors.toList());

        return ResponseEntity.ok(menuItemDTOs);
    }

    @GetMapping("/list")
    public ResponseEntity<List<MenuItem>> listMenuItems(@RequestParam Long restaurantId) {
        List<MenuItem> menuItems = menuItemService.findMenuItemsByRestaurantId(restaurantId);
        return ResponseEntity.ok(menuItems);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteMenuItem(@PathVariable Long id) {
        try {
            menuItemService.deleteMenuItem(id);
            return ResponseEntity.ok("Menu item deleted successfully.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Menu item not found.");
        }
    }
}