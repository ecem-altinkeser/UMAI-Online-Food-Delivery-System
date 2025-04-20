package com.example.UMAI.service.interfaces;
import java.util.List;
import java.util.Optional;

import com.example.UMAI.model.entity.Courier;
public interface CourierService {
    Courier saveCourier(Courier courier);
    Courier findCourier(Long id);
    List<Courier> fetchAllCouriers();
    boolean emailExists(String email);
    Optional<Courier> loginCourier(String email, String password);
    void updateStatus(Long id, String status);
}