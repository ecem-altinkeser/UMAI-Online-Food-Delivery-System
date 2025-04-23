package com.example.UMAI.repository;

import com.example.UMAI.model.entity.Order;

import java.util.List;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByCustomerId(Long customerId);
    List<Order> findByRestaurantId(Long restaurantId);

    @Query("SELECT o FROM Order o WHERE o.courier.id = :courierId")
    List<Order> findByCourierId(@Param("courierId") Long courierId);

    List<Order> findAll(); 


    

}