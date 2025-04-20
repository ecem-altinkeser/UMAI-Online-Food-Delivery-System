package com.example.UMAI.service.impl;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
import com.example.UMAI.service.interfaces.CourierService;
import com.example.UMAI.repository.CourierRepository;
import com.example.UMAI.model.entity.Courier;

@Service
@RequiredArgsConstructor
public class CourierServiceImpl implements CourierService {
    private final CourierRepository courierRepository;

    @Override
    public Courier saveCourier(Courier courier) {
        courier.setStatus("pending");
        return courierRepository.save(courier);
    }

    @Override
    public Courier findCourier(Long id) {
        return courierRepository.findById(id).orElse(null);
    }

    @Override
    public List<Courier> fetchAllCouriers() {
        return courierRepository.findAll();
    }

    @Override
    public boolean emailExists(String email) {
        return courierRepository.checkEmail(email).isPresent();
    }
    
    @Override
    public Optional<Courier> loginCourier(String email, String password) {
        return courierRepository.checkCourier(email, password);
    }

    @Override
    public void updateStatus(Long id, String status) {
        Courier courier = this.findCourier(id);
        courier.setStatus(status);
        courierRepository.save(courier);
    }
}