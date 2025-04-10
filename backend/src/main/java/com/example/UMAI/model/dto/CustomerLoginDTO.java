package com.example.UMAI.model.dto;

<<<<<<< Updated upstream:backend/src/main/java/com/example/UMAI/model/dto/CustomerLoginDTO.java
=======
import com.example.UMAI.model.enums.Role;
>>>>>>> Stashed changes:backend/src/main/java/com/example/UMAI/model/dto/UserLoginDTO.java
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CustomerLoginDTO {
    private String email;
    private String password;
}