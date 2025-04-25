package com.example.UMAI.service.interfaces;

import java.util.List;
import java.util.Optional;
import com.example.UMAI.model.entity.CustomerFavorite;

public interface CustomerFavoriteService {    
    Optional<List<CustomerFavorite>> getCustomerFavoriteRestaurants(Long customerId);
    void addCustomFavorite(Long customerId, Long restaurantId);
    void deleteCustomerFavorite(Long customerID, Long restaurantId);
}