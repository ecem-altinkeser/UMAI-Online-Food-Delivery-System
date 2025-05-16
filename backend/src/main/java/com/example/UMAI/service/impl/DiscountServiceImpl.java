package com.example.UMAI.service.impl;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;
import com.example.UMAI.repository.DiscountRepository;
import com.example.UMAI.repository.MenuItemRepository;
import com.example.UMAI.service.interfaces.DiscountService;
import lombok.RequiredArgsConstructor;
import com.example.UMAI.model.entity.Discount;
import com.example.UMAI.model.entity.MenuItem;

@Service
@RequiredArgsConstructor
public class DiscountServiceImpl implements DiscountService {

    private final DiscountRepository discountRepository;
    private final MenuItemRepository menuItemRepository;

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
        Discount discount = discountRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Discount not found"));
        boolean wasActive = discount.getActive();
        discountRepository.deleteById(id);

        if (wasActive) {
            List<MenuItem> menuItems = menuItemRepository.findAll();
            for (MenuItem menu : menuItems) {
                menu.setDiscountedPrice(menu.getPrice());
            }
            menuItemRepository.saveAll(menuItems);
        }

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
        discountRepository.save(discountToActivate);
        List<MenuItem> menuItems = menuItemRepository.findAll();
        for (MenuItem menu : menuItems) {
            BigDecimal discounted = BigDecimal.valueOf(menu.getPrice())
                    .multiply(BigDecimal.valueOf(1 - discountToActivate.getDiscountPercentage() / 100))
                    .setScale(2, RoundingMode.HALF_UP);

            menu.setDiscountedPrice(discounted.doubleValue());
 
        }
        menuItemRepository.saveAll(menuItems);        
        return discountToActivate;
    }

    @Override
    public Discount deactivateDiscount(Long id) {
        Discount discount = discountRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Discount not found"));

        discount.setActive(false);
        discountRepository.save(discount);
        List<MenuItem> menuItems = menuItemRepository.findAll();
        for (MenuItem menu : menuItems) {
            menu.setDiscountedPrice(menu.getPrice());
        }
        menuItemRepository.saveAll(menuItems);
        return discount;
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