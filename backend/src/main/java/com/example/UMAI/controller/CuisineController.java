package com.example.UMAI.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.example.UMAI.service.interfaces.CuisineService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/cuisine")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5174", "http://localhost:5173"})
public class CuisineController {

    private final CuisineService cuisineService;
    
    @GetMapping("/get-cuisine-types")
    public ResponseEntity<?> getCuisineTypes() {
        return ResponseEntity.ok(cuisineService.fetchAllCuisineTypes());   
    }
    
}