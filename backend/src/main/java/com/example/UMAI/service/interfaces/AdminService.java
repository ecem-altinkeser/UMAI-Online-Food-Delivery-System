package com.example.UMAI.service.interfaces;

import java.util.Optional;
import com.example.UMAI.model.entity.Admin;

public interface AdminService {
    boolean emailExists(String email);
    Optional<Admin> loginAdmin(String email, String password);
    Admin saveAdmin(Admin admin);
}