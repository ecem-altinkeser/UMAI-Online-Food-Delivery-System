package com.example.UMAI.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.UMAI.model.entity.Cuisine;
import java.util.Optional;

public interface CuisineRepository extends JpaRepository<Cuisine, Long> {   
    Optional<Cuisine> findByNameIgnoreCase(String name);
}