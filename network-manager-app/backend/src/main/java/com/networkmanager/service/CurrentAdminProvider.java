package com.networkmanager.service;

import com.networkmanager.model.Admin;
import com.networkmanager.repository.AdminRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class CurrentAdminProvider {

    private final AdminRepository adminRepository;

    public Admin getCurrentAdmin() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return adminRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalStateException("Authenticated admin not found"));
    }

    public Long getCurrentAdminId() {
        return getCurrentAdmin().getId();
    }
}
