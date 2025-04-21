package com.example.UMAI.service.interfaces;

import java.util.List;
import java.util.Optional;
import com.example.UMAI.model.entity.Discount;

public interface DiscountService {
    Discount saveDiscount(Discount discount);
    Discount findDiscount(Long id);    
    List<Discount> fetchAllDiscounts();
    void deleteDiscount(Long id);
    Discount deactivateDiscount(Long id);
    Discount activateDiscount(Long id);
    Optional<Discount> findActiveDiscount();
}