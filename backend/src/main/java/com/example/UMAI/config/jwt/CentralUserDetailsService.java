package com.example.UMAI.config.jwt;

import com.example.UMAI.repository.AdminRepository;
import com.example.UMAI.repository.CourierRepository;
import com.example.UMAI.repository.CustomerRepository;
import com.example.UMAI.repository.RestaurantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CentralUserDetailsService implements UserDetailsService {

    private final CustomerRepository customerRepository;
    private final RestaurantRepository restaurantRepository;
    private final AdminRepository adminRepository;
    private final CourierRepository courierRepository;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        // Try each user type in order
        return customerRepository.findByEmail(email).map(user -> (UserDetails) user)
            .or(() -> restaurantRepository.findByEmail(email).map(user -> (UserDetails) user))
            .or(() -> adminRepository.findByEmail(email).map(user -> (UserDetails) user))
            .or(() -> courierRepository.findByEmail(email).map(user -> (UserDetails) user))
            .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));
    }
}
