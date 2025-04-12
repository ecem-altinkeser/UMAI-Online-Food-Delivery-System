package com.example.UMAI.service.interfaces;

import java.util.List;
import java.util.Optional;
import com.example.UMAI.model.dto.MenuItemDTO;
import com.example.UMAI.model.entity.MenuItem;

public interface MenuItemService {
    MenuItem addMenuItem(MenuItemDTO menuItemDTO);

    Optional<MenuItem> findMenuItem(Long id);

    MenuItem saveMenuItem(MenuItem menuItem);

    List<MenuItem> findByRestaurant(Long id);

    List<MenuItem> findMenuItemsByRestaurantId(Long restaurantId);

    void deleteMenuItem(Long id);
}