package com.example.UMAI.service.interfaces;

public interface EmailService {
    void sendResetEmail(String to, String resetLink); // Send password reset email
    
}
