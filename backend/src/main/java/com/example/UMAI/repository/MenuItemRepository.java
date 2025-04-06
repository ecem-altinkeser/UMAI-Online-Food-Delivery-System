package com.example.UMAI.repository;

import com.example.UMAI.model.entity.MenuItem;
import com.example.UMAI.model.entity.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
    MenuItem findById(long id);
    MenuItem findByName(String name);
    MenuItem findByDescription(String description);
    MenuItem findByPrice(double price);
    List<MenuItem> findByRestaurant(Restaurant restaurant);
    MenuItem findByCategory(String category);
}