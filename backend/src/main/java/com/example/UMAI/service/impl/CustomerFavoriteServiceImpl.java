package com.example.UMAI.service.impl;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
import com.example.UMAI.repository.CustomerFavoriteRepository;
import com.example.UMAI.service.interfaces.CustomerFavoriteService;
import lombok.RequiredArgsConstructor;
import com.example.UMAI.model.entity.CustomerFavorite;

@Service
@RequiredArgsConstructor
public class CustomerFavoriteServiceImpl implements CustomerFavoriteService {

    private final CustomerFavoriteRepository customerFavoriteRepository;

    @Override
    public Optional<List<CustomerFavorite>> getCustomerFavoriteRestaurants(Long customerId) {
        Optional<List<CustomerFavorite>> favorites =  customerFavoriteRepository.getFavorites(customerId);
        return favorites;
    }

    @Override
    public void addCustomFavorite(Long customerId, Long restaurantId) {
        Optional<CustomerFavorite> existingFavorite = customerFavoriteRepository.findFavRestaurantByCustomerId(customerId, restaurantId);
        if (existingFavorite.isEmpty()) {
            CustomerFavorite customerFavorite = new CustomerFavorite();
            customerFavorite.setCustomerId(customerId);
            customerFavorite.setRestaurantId(restaurantId);
            customerFavoriteRepository.save(customerFavorite);
        } else {
            System.out.println("This restaurant is already in the customer's favorites.");
        }
    }

    @Override
    public void deleteCustomerFavorite(Long customerID, Long restaurantId) {
        Optional<CustomerFavorite> favorite = customerFavoriteRepository.findFavRestaurantByCustomerId(customerID, restaurantId);
        if (favorite.isPresent()) {
            customerFavoriteRepository.deleteById(favorite.get().getId());
        }
    }
}