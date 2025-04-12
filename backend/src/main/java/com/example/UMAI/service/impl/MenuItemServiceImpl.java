package com.example.UMAI.service.impl;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.UMAI.model.dto.MenuItemDTO;
import com.example.UMAI.model.entity.MenuItem;
import com.example.UMAI.model.entity.Restaurant;
import com.example.UMAI.repository.MenuItemRepository;
import com.example.UMAI.repository.RestaurantRepository;
import com.example.UMAI.service.interfaces.MenuItemService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class MenuItemServiceImpl implements MenuItemService {

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Override
    public MenuItem addMenuItem(MenuItemDTO menuItemDTO) {

        Restaurant restaurant = restaurantRepository.findById(menuItemDTO.getRestaurantId()).orElse(null);
        MenuItem menuItem = new MenuItem();
        menuItem.setName(menuItemDTO.getName());
        menuItem.setDescription(menuItemDTO.getDescription());
        menuItem.setPrice(menuItemDTO.getPrice());
        menuItem.setCategory(menuItemDTO.getCategory());
        menuItem.setRestaurant(restaurant);

        return menuItemRepository.save(menuItem);
    }

    @Override
    public Optional<MenuItem> findMenuItem(Long id) {
        return menuItemRepository.findById(id);
    }

    @Override
    public MenuItem saveMenuItem(MenuItem menuItem) {
        return menuItemRepository.save(menuItem);
    }

    @Override
    public List<MenuItem> findByRestaurant(Long id) {
        return menuItemRepository.findByRestaurantId(id);
    }

    // Eklenen method: Belirtilen ID'ye sahip menü öğesini siler.
    @Override
    public void deleteMenuItem(Long id) {
        menuItemRepository.deleteById(id);
    }

    // Eklenen method: Belirli bir restorana ait menü öğelerini getirir.
    @Override
    public List<MenuItem> findMenuItemsByRestaurantId(Long restaurantId) {
        return menuItemRepository.findByRestaurantId(restaurantId);
    }
}