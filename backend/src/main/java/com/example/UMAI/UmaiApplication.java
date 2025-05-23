package com.example.UMAI;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import com.example.UMAI.repository.AdminRepository;
import com.example.UMAI.model.entity.Admin;
import com.example.UMAI.model.enums.Role;

@SpringBootApplication
public class UmaiApplication {

	public static void main(String[] args) {
		SpringApplication.run(UmaiApplication.class, args);
	}

	@Bean
	CommandLineRunner setupAdmin(AdminRepository adminRepository) {
		return args -> {
			String email = "admin@example.com";
			if (adminRepository.findByEmail(email).isEmpty()) {
				BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
				Admin admin = new Admin();
				admin.setFirstname("System");
				admin.setLastname("Administrator");
				admin.setEmail(email);
				admin.setPassword(encoder.encode("admin123")); // ⚠️ Use a secure password
				admin.setRole(Role.ADMIN);

				adminRepository.save(admin);
				System.out.println("✅ Default admin created: " + email);
			} else {
				System.out.println("ℹ️ Admin already exists: " + email);
			}
		};
	}
}