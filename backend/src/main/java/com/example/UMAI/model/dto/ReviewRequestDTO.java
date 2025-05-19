package com.example.UMAI.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReviewRequestDTO {
    private Long orderId;
    private Integer rating; // 1-5, nullable for cases where only comment is provided
    private String comment; // nullable for cases where only rating is provided
}