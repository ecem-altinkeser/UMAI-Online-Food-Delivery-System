package com.example.UMAI.service.interfaces;
import java.util.List;
import com.example.UMAI.model.entity.Courier;
public interface CourierService {
    Courier saveCourier(Courier courier);
    Courier findCourier(Long id);
    List<Courier> fetchAllCouriers();
    boolean emailExists(String email);
    
}