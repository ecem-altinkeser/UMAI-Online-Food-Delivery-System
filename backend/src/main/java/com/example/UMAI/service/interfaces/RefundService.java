package com.example.UMAI.service.interfaces;

import java.util.List;
import com.example.UMAI.model.entity.Refund;

public interface RefundService {
    List<Refund> getAllRefunds();
    Refund getRefundById(Long id);
    Refund saveRefund(Refund refund);
    void deleteRefund(Long id);
    Refund approveRefund(Long id);
    Refund rejectRefund(Long id);
    Refund getRefundByOrderId(Long orderId);
}