package com.example.UMAI.service.impl;

import java.util.Optional;
import org.springframework.stereotype.Service;
import com.example.UMAI.model.entity.Admin;
import com.example.UMAI.repository.AdminRepository;
import com.example.UMAI.service.interfaces.AdminService;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {
    
    private final AdminRepository adminRepository;

    @Override
    public Admin saveAdmin(Admin admin) {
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
}