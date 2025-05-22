package com.example.UMAI.service.impl;

import java.time.Instant;
import java.util.Optional;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.example.UMAI.model.entity.Admin;
import com.example.UMAI.repository.AdminRepository;
import com.example.UMAI.service.interfaces.AdminService;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {
    
    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    @Override
    public Admin saveAdmin(Admin admin) {
        admin.setPassword(passwordEncoder.encode(admin.getPassword()));
        return adminRepository.save(admin);
    }

    @Override
    public boolean emailExists(String email) {
        return adminRepository.checkEmail(email).isPresent();
    }

    @Override
    public Optional<Admin> loginAdmin(String email, String password) {
        return adminRepository.checkAdmin(email, password);
    }

    @Override
    public void createPasswordResetToken(String email, String token, Instant expiresAt) {
        Admin c = adminRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("No restaurant"));
        c.setResetPasswordToken(token);
        c.setResetPasswordExpiresAt(expiresAt);
        adminRepository.save(c);
    }

    @Override
    public Optional<Admin> getByResetToken(String token) {
        return adminRepository.findByResetPasswordToken(token)
                .filter(c -> c.getResetPasswordExpiresAt().isAfter(Instant.now()));
    }

    @Override
    public void clearPasswordResetToken(Admin c) {
        c.setResetPasswordToken(null);
        c.setResetPasswordExpiresAt(null);
        adminRepository.save(c);
    }

    @Override
    public UserDetails loadUserByEmail(String email) {
        return adminRepository.findByEmail(email)
            .orElseThrow(() -> new UsernameNotFoundException("Customer not found with email: " + email));
    }

    @Override
    public Optional<Admin> findByEmail(String email) {
        return adminRepository.findByEmail(email);
    }

}