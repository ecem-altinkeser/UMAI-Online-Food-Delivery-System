package com.example.UMAI.service.interfaces;

import java.time.Instant;
import java.util.Optional;
import org.springframework.security.core.userdetails.UserDetails;
import com.example.UMAI.model.entity.Admin;

public interface AdminService {
    boolean emailExists(String email);
    Optional<Admin> loginAdmin(String email, String password);
    Admin saveAdmin(Admin admin);
    void createPasswordResetToken(String email, String token, Instant expiresAt);
    public Optional<Admin> getByResetToken(String token);
    public void clearPasswordResetToken(Admin c);
    UserDetails loadUserByEmail(String email);
    Optional<Admin> findByEmail(String email);
}