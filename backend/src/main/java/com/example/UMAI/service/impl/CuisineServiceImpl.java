package com.example.UMAI.service.impl;

import com.example.UMAI.model.entity.Cuisine;
import org.springframework.stereotype.Service;
import com.example.UMAI.repository.CuisineRepository;
import com.example.UMAI.service.interfaces.CuisineService;
import lombok.RequiredArgsConstructor;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CuisineServiceImpl implements CuisineService{

    private final CuisineRepository cuisineRepository;
    @Override
    public List<Cuisine> fetchAllCuisineTypes() {
        return cuisineRepository.findAll();
    }

    
}