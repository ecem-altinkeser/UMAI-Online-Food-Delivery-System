package com.example.UMAI.service.impl;

import com.example.UMAI.model.entity.Cuisine;
import com.example.UMAI.model.entity.Restaurant;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import com.example.UMAI.repository.CuisineRepository;
import com.example.UMAI.repository.RestaurantRepository;
import com.example.UMAI.service.interfaces.CuisineService;
import lombok.RequiredArgsConstructor;
import java.io.IOException;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CuisineServiceImpl implements CuisineService{

    private final CuisineRepository cuisineRepository;
    private final RestaurantRepository restaurantRepository;
    
    @Override
    public List<Cuisine> fetchAllCuisineTypes() {
        return cuisineRepository.findAll();
    }

    @Override
    public Cuisine addCuisine(String name, MultipartFile image) throws IOException {
        try {
            Cuisine cuisine = new Cuisine();
            cuisine.setName(name);
            cuisine.setImage(image.getBytes());
            return cuisineRepository.save(cuisine);
        } catch (IOException err) {
            throw new RuntimeException("Failed to store image!", err);
        }
    }

    @Override
    @Transactional
    public void deleteCuisine(Long id) {
        Cuisine cuisine = cuisineRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Cuisine not found"));

        for (Restaurant restaurant : cuisine.getRestaurants()) {
            restaurant.getCuisines().remove(cuisine);
        }
        restaurantRepository.saveAll(cuisine.getRestaurants());
        cuisineRepository.delete(cuisine);
    }
    
    @Override
    public Cuisine editCuisine(Long id, String name, MultipartFile image) throws IOException {
        Cuisine cuisine = cuisineRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cuisine not found"));

        if (name != null && !name.isBlank()) {
            cuisine.setName(name);
        }

        if (image != null && !image.isEmpty()) {
            cuisine.setImage(image.getBytes());
            System.out.println("Image is updated");
        }

        return cuisineRepository.save(cuisine);
    }
}