package com.example.UMAI.controller;

import java.io.IOException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.MediaType;
import com.example.UMAI.model.entity.Cuisine;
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

    @PostMapping("/add-cuisine")
    public ResponseEntity<?> addCuisine(
            @RequestParam("name") String name,
            @RequestParam("image") MultipartFile image
    ) throws IOException {
        Cuisine saved = cuisineService.addCuisine(name, image);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/delete-cuisine/{id}")
    public ResponseEntity<Void> deleteCuisine(@PathVariable Long id) {
        cuisineService.deleteCuisine(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping(value = "/edit-cuisine/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Cuisine editCuisine(
        @PathVariable Long id,
        @RequestParam("name") String name,
        @RequestParam(value = "image", required = false) MultipartFile image) throws IOException {
        return cuisineService.editCuisine(id, name, image);
    }
}