package com.example.UMAI.service.interfaces;
import java.time.Instant;
import java.util.List;
import java.util.Optional;
import org.springframework.security.core.userdetails.UserDetails;
import com.example.UMAI.model.entity.Courier;

public interface CourierService {
    Courier saveCourier(Courier courier);
    Courier findCourier(Long id);
    List<Courier> fetchAllCouriers();
    boolean emailExists(String email);
    Optional<Courier> loginCourier(String email, String password);
    void updateStatus(Long id, String status);
    void createPasswordResetToken(String email, String token, Instant expiresAt);
    public Optional<Courier> getByResetToken(String token);
    public void clearPasswordResetToken(Courier c);
    public Courier updateCourier(Courier courier);
    public void addTipToCourier(Long courierId, double tipAmount);
    UserDetails loadUserByEmail(String email);
    Optional<Courier> findByEmail(String email);
}