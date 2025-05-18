package com.example.UMAI.service.impl;

import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;
import com.example.UMAI.model.entity.Refund;
import com.example.UMAI.repository.RefundRepository;
import com.example.UMAI.service.interfaces.RefundService;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RefundServiceImpl implements RefundService {

    private final RefundRepository refundRepository;

    @Override
    public List<Refund> getAllRefunds() {
        return refundRepository.findAll();
    }

    @Override
    public Refund getRefundById(Long id) {
        Optional<Refund> refund = refundRepository.findById(id);
        return refund.orElse(null);
    }

    @Override
    public Refund getRefundByOrderId(Long orderId) {
        return refundRepository.findByOrderId(orderId);
    }

    @Override
    public Refund saveRefund(Refund refund) {
        return refundRepository.save(refund);
    }

    @Override
    public void deleteRefund(Long id) {
        refundRepository.deleteById(id);
    }

    @Override
    public Refund approveRefund(Long id) {
        Refund refund = getRefundById(id);
        if (refund != null) {
            refund.setStatus("APPROVED");
            return refundRepository.save(refund);
        }
        return null;
    }

    @Override
    public Refund rejectRefund(Long id) {
        Refund refund = getRefundById(id);
        if (refund != null) {
            refund.setStatus("REJECTED");
            return refundRepository.save(refund);
        }
        return null;
    }
}