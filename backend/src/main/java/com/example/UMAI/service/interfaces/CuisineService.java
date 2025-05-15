package com.example.UMAI.service.interfaces;

import java.io.IOException;
import java.util.List;
import org.springframework.web.multipart.MultipartFile;
import com.example.UMAI.model.entity.Cuisine;

public interface CuisineService {
    List<Cuisine> fetchAllCuisineTypes();
    Cuisine addCuisine(String name, MultipartFile image) throws IOException;
    void deleteCuisine(Long id);
    Cuisine editCuisine(Long id, String name, MultipartFile image) throws IOException;
}