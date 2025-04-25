package com.example.UMAI.repository;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import com.example.UMAI.model.entity.CustomerFavorite;

public interface CustomerFavoriteRepository extends JpaRepository<CustomerFavorite, Long> {
    @Query("SELECT c FROM CustomerFavorite c WHERE c.customerId = :id")
    Optional<List<CustomerFavorite>> getFavorites(@Param("id") Long id);

    @Query("SELECT c FROM CustomerFavorite c WHERE c.customerId = :id AND c.restaurantId = :restaurantId")
    Optional<CustomerFavorite> findFavRestaurantByCustomerId(@Param("id") Long id, @Param("restaurantId") Long restaurantId);
}