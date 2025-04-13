package com.example.UMAI.controller;

import org.springframework.web.bind.annotation.RestController;
import com.example.UMAI.model.dto.MenuItemDTO;
import com.example.UMAI.model.entity.MenuItem;
import com.example.UMAI.service.interfaces.MenuItemService;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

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
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("/api/menu-items")
@RequiredArgsConstructor
@CrossOrigin(origins = { "http://localhost:5174", "http://localhost:5173" })
public class MenuItemController {

    @Autowired
    private MenuItemService menuItemService;

    @PostMapping("/add-menu-item")
    public ResponseEntity<?> addMenuItem(@RequestBody MenuItemDTO menuItemDTO) {
        MenuItem newMenuItem = menuItemService.addMenuItem(menuItemDTO);
        return ResponseEntity.ok(newMenuItem);
    }

    @PutMapping("/update")
    public ResponseEntity<?> updateMenuItem(@RequestBody MenuItem updatedItem) {
        Optional<MenuItem> existingItem = menuItemService.findMenuItem(updatedItem.getId());

        if (existingItem.isPresent()) {
            MenuItem oldItem = existingItem.get();
            if (updatedItem.getName() != null) {
                oldItem.setName(updatedItem.getName());
            }
            if (updatedItem.getDescription() != null) {
                oldItem.setDescription(updatedItem.getDescription());
            }
            if (updatedItem.getPrice() > 0) {
                oldItem.setPrice(updatedItem.getPrice());
            }
            if (updatedItem.getCategory() != null) {
                oldItem.setCategory(updatedItem.getCategory());
            }

            menuItemService.saveMenuItem(oldItem);
            return ResponseEntity.ok(oldItem);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Menu item not found.");
        }
    }

    @GetMapping("/restaurant/{restaurantId}")
    public ResponseEntity<List<MenuItem>> getMenuItemsByRestaurantId(@PathVariable Long restaurantId) {
        List<MenuItem> menuItems = menuItemService.findByRestaurant(restaurantId);
        return ResponseEntity.ok(menuItems);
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