package com.example.UMAI.service.interfaces;

import java.util.List;
import java.util.Optional;
import org.springframework.web.multipart.MultipartFile;
import com.example.UMAI.model.entity.MenuItem;

public interface MenuItemService {
    MenuItem addMenuItem(String name, Double price, String category, String description, Long restaurantId, MultipartFile image);
    Optional<MenuItem> findMenuItem(Long id);

    MenuItem saveMenuItem(MenuItem menuItem);

    List<MenuItem> findByRestaurant(Long id);

    List<MenuItem> findMenuItemsByRestaurantId(Long restaurantId);

    void deleteMenuItem(Long id);
}