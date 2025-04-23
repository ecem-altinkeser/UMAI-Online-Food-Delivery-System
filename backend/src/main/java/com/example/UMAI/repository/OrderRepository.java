package com.example.UMAI.repository;

import com.example.UMAI.model.entity.Order;

import java.util.List;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.jpa.repository.JpaRepository;


public interface OrderRepository extends JpaRepository<Order, Long> {
    /** Fetch all orders for a given customer */
    @Query("SELECT o FROM Order o WHERE o.customer.id = :customerId")
    List<Order> findByCustomerId(@Param("customerId") Long customerId);

    /** Fetch all orders for a given restaurant */
    @Query("SELECT o FROM Order o WHERE o.restaurant.id = :restaurantId")
    List<Order> findByRestaurantId(@Param("restaurantId") Long restaurantId);

    @Query("SELECT o FROM Order o WHERE o.courier.id = :courierId")
    List<Order> findByCourierId(@Param("courierId") Long courierId);

    /** Fetch all orders in a given status (e.g. LOOKING_FOR_COURIER) */
    @Query("SELECT o FROM Order o WHERE o.status = :status")
    List<Order> findByStatus(@Param("status") String status);

    /** Fetch un-assigned orders in a given status */
    @Query("SELECT o FROM Order o WHERE o.status = :status AND o.courier IS NULL")
    List<Order> findByStatusAndUnassigned(@Param("status") String status);

    /** Fetch all orders for a courier with exactly this status */
    @Query("SELECT o FROM Order o WHERE o.courier.id = :courierId AND o.status = :status")
    List<Order> findByCourierIdAndStatus(
        @Param("courierId") Long courierId,
        @Param("status")    String status
    );

    /** Fetch all orders for a courier whose status is in the given list */
    @Query("SELECT o FROM Order o WHERE o.courier.id = :courierId AND o.status IN :statuses")
    List<Order> findByCourierIdAndStatusIn(
        @Param("courierId") Long courierId,
        @Param("statuses")  List<String> statuses
    );

    @Query("SELECT o FROM Order o WHERE o.status = :status AND o.courier IS NULL")
    List<Order> findByStatusAndCourierIsNull(@Param("status") String status);

    List<Order> findAll();

}