package com.example.UMAI.service.impl;

import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;
import com.example.UMAI.repository.DiscountRepository;
import com.example.UMAI.service.interfaces.DiscountService;
import lombok.RequiredArgsConstructor;
import com.example.UMAI.model.entity.Discount;

@Service
@RequiredArgsConstructor
public class DiscountServiceImpl implements DiscountService {

    private final DiscountRepository discountRepository;

    @Override
    public Discount saveDiscount(Discount discount) {
        return discountRepository.save(discount);
    }

    @Override
    public Discount findDiscount(Long id) {
        return discountRepository.findById(id).orElse(null);
    }

    @Override
    public List<Discount> fetchAllDiscounts() {
        return discountRepository.findAll();
    }

    @Override
    public void deleteDiscount(Long id) {
        discountRepository.deleteById(id);
    }

    @Override
    public Discount activateDiscount(Long id) {
        List<Discount> activeDiscounts = discountRepository.findByActiveTrue();
        for (Discount discount : activeDiscounts) {
            discount.setActive(false);
        }
        discountRepository.saveAll(activeDiscounts);

        Discount discountToActivate = discountRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Discount not found"));

        discountToActivate.setActive(true);
        return discountRepository.save(discountToActivate);
    }

    @Override
    public Discount deactivateDiscount(Long id) {
        Discount discount = discountRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Discount not found"));

        discount.setActive(false);
        return discountRepository.save(discount);
    }

    @Override
    public Optional<Discount> findActiveDiscount() {
        List<Discount> discounts = this.fetchAllDiscounts();
        for (Discount discount : discounts) {
            if (discount.getActive()) {
                return Optional.of(discount);
            }
        }
        return Optional.empty();
    }
}