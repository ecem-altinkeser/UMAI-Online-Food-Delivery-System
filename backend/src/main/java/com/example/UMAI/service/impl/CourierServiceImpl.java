package com.example.UMAI.service.impl;
import java.time.Instant;
import java.util.List;
import java.util.Optional;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
import com.example.UMAI.service.interfaces.CourierService;
import com.example.UMAI.repository.CourierRepository;
import com.example.UMAI.model.entity.Courier;

@Service
@RequiredArgsConstructor
public class CourierServiceImpl implements CourierService {
    private final CourierRepository courierRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public Courier saveCourier(Courier courier) {
        courier.setStatus("pending");
        courier.setPassword(passwordEncoder.encode(courier.getPassword()));
        return courierRepository.save(courier);
    }

    @Override
    public Courier updateCourier(Courier courier) {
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

    @Override
    public void createPasswordResetToken(String email, String token, Instant expiresAt) {
        Courier c = courierRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("No restaurant"));
        c.setResetPasswordToken(token);
        c.setResetPasswordExpiresAt(expiresAt);
        courierRepository.save(c);
    }

    @Override
    public Optional<Courier> getByResetToken(String token) {
        return courierRepository.findByResetPasswordToken(token)
                .filter(c -> c.getResetPasswordExpiresAt().isAfter(Instant.now()));
    }

    @Override
    public void clearPasswordResetToken(Courier c) {
        c.setResetPasswordToken(null);
        c.setResetPasswordExpiresAt(null);
        courierRepository.save(c);
    }

    @Override
    public void addTipToCourier(Long courierId, double tipAmount) {
        Courier courier = courierRepository.findById(courierId)
            .orElseThrow(() -> new RuntimeException("Courier not found"));
        courier.setTotalGain(courier.getTotalGain() + tipAmount);
        courierRepository.save(courier);
    }

    @Override
    public UserDetails loadUserByEmail(String email) {
        return courierRepository.findByEmail(email)
            .orElseThrow(() -> new UsernameNotFoundException("Customer not found with email: " + email));
    }

    @Override
    public Optional<Courier> findByEmail(String email) {
        return courierRepository.findByEmail(email);
    }
}