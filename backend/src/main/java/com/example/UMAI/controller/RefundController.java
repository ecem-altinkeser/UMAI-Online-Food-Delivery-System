package com.example.UMAI.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.UMAI.model.dto.RefundRequestDTO;
import com.example.UMAI.model.entity.Order;
import com.example.UMAI.model.entity.Refund;
import com.example.UMAI.service.interfaces.OrderService;
import com.example.UMAI.service.interfaces.RefundService;
import lombok.RequiredArgsConstructor;
import java.util.List;
import java.util.stream.Collectors;
import com.example.UMAI.model.dto.RefundResponseDTO;


@RestController
@RequestMapping("/api/refund")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5174", "http://localhost:5173"})
public class RefundController {

    private final RefundService refundService;
    private final OrderService orderService;

    @GetMapping("/all")
    public ResponseEntity<List<Refund>> getAllRefunds() {
        return new ResponseEntity<>(refundService.getAllRefunds(), HttpStatus.OK);
    }


    //ADMIN SAYFASINDA BU ÇAĞIRILACAK ACCEPT REJECT İÇİN
    @GetMapping("/pending")
    public ResponseEntity<List<RefundResponseDTO>> getAllPendingRefunds() {
        List<Refund> allRefunds = refundService.getAllRefunds();
        List<RefundResponseDTO> pendingRefunds = allRefunds.stream()
                .filter(refund -> "PENDING".equals(refund.getStatus()))
                .map(RefundResponseDTO::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(pendingRefunds);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getRefundById(@PathVariable Long id) {
        Refund refund = refundService.getRefundById(id);
        if (refund != null) {
            RefundResponseDTO dto = new RefundResponseDTO(refund);
            return ResponseEntity.ok(dto);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Refund not found");
        }
    }

    @GetMapping("/order/{orderId}")
    public ResponseEntity<RefundResponseDTO> getRefundByOrderId(@PathVariable Long orderId) {
        Refund refund = refundService.getRefundByOrderId(orderId);
        
        if (refund == null) {
            return ResponseEntity.notFound().build();
        }

        RefundResponseDTO dto = new RefundResponseDTO(refund);
        return ResponseEntity.ok(dto);
    }

    @PostMapping("/request")
    public ResponseEntity<?> requestRefund(@RequestBody RefundRequestDTO refundRequestDTO) {
        Order order = orderService.findOrder(refundRequestDTO.getOrderId());
        
        if (order == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Order not found");
        }
        
        Refund refund = new Refund();
        refund.setOrder(order);
        refund.setRefundText(refundRequestDTO.getRefundText());
        refund.setStatus("PENDING");
        order.setIsRefundRequested(true);
        
        Refund savedRefund = refundService.saveRefund(refund);
        RefundResponseDTO dto = new RefundResponseDTO(savedRefund);
        
        return ResponseEntity.ok(dto);
    }

    @PutMapping("/accept/{id}")
    public ResponseEntity<?> acceptRefund(@PathVariable Long id) {
        Refund refund = refundService.getRefundById(id);
        
        if (refund == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Refund not found");
        }
        
        if (!"PENDING".equals(refund.getStatus())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Only pending refunds can be accepted");
        }
        
        refund.setStatus("ACCEPTED");
        Refund updatedRefund = refundService.saveRefund(refund);
        
        RefundResponseDTO dto = new RefundResponseDTO(updatedRefund);
        return ResponseEntity.ok(dto);
    }

    @PutMapping("/reject/{id}")
    public ResponseEntity<?> rejectRefund(@PathVariable Long id) {
        Refund refund = refundService.getRefundById(id);
        
        if (refund == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Refund not found");
        }
        
        if (!"PENDING".equals(refund.getStatus())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Only pending refunds can be rejected");
        }
        
        refund.setStatus("REJECTED");
        Refund updatedRefund = refundService.saveRefund(refund);
        
        RefundResponseDTO dto = new RefundResponseDTO(updatedRefund);
        return ResponseEntity.ok(dto);
    }
}