package com.example.UMAI.controller;

import java.util.Optional;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.example.UMAI.service.interfaces.DiscountService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import com.example.UMAI.model.entity.Discount;

@RestController
@RequestMapping("/api/discount")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5174", "http://localhost:5173"})
public class DiscountController {
    
    private final DiscountService discountService;

    @GetMapping("/active-discount")
    public ResponseEntity<?> getActiveDiscount() {
        Optional<Discount> activeDiscount = discountService.findActiveDiscount();
        if (activeDiscount.isPresent()) {
            return ResponseEntity.ok(activeDiscount.get());      
        } else {
            return ResponseEntity.noContent().build();
        }
    }
}