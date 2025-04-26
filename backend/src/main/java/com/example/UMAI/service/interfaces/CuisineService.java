package com.example.UMAI.service.interfaces;

import java.util.List;
import com.example.UMAI.model.entity.Cuisine;

public interface CuisineService {
    List<Cuisine> fetchAllCuisineTypes();
}