package com.example.UMAI.service.impl;

import java.io.IOException;
import java.util.List;
import java.util.Optional;
import com.example.UMAI.model.entity.Cuisine;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import com.example.UMAI.model.entity.MenuItem;
import com.example.UMAI.model.entity.Restaurant;
import com.example.UMAI.repository.CuisineRepository;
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

    @Autowired
    private CuisineRepository cuisineRepository;

    @Override
    public MenuItem addMenuItem(String name, Double price, String category, String description, Long restaurantId, MultipartFile image) {

        Restaurant restaurant = restaurantRepository.findById(restaurantId).orElse(null);
        Cuisine cuisine = cuisineRepository.findByNameIgnoreCase(category)
            .orElseGet(() -> {
                Cuisine newCuisine = new Cuisine();
                newCuisine.setName(category);
                return cuisineRepository.save(newCuisine);
            });
        MenuItem menuItem = new MenuItem();
        menuItem.setName(name);
        menuItem.setDescription(description);
        menuItem.setPrice(price);
        menuItem.setCategory(category);
        menuItem.setRestaurant(restaurant);
        menuItem.setDiscountedPrice(price);
        if (image != null && !image.isEmpty()) {
            try {
                byte[] imageData = image.getBytes();
                menuItem.setImage(imageData);
            } catch (IOException e) {
            }
        }

        if (!restaurant.getCuisines().contains(cuisine)) {
            restaurant.getCuisines().add(cuisine);
            restaurantRepository.save(restaurant);  // persist the relationship
        }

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