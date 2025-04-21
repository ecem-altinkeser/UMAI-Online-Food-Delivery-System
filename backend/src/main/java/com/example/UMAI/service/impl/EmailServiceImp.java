package com.example.UMAI.service.impl;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;

import com.example.UMAI.service.interfaces.EmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailServiceImp implements EmailService {
    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String from;

    @Override
    public void sendResetEmail(String to, String resetLink) {
        SimpleMailMessage msg = new SimpleMailMessage();
        msg.setFrom(from);
        msg.setTo(to);
        msg.setSubject("Reset your UMAI password");
        msg.setText(
                "You requested a password reset for your UMAI account.\n\n" +
                        "Please click the link below (or copy & paste into your browser) to choose a new password:\n\n"
                        +
                        resetLink + "\n\n" +
                        "If you didn’t request this, simply ignore this email.");
        mailSender.send(msg);
    }

}