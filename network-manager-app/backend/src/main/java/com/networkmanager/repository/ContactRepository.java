package com.networkmanager.repository;

import com.networkmanager.model.Contact;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ContactRepository extends JpaRepository<Contact, Long> {
    List<Contact> findByOwnerIdOrderByCreatedAtDesc(Long ownerId);
    Optional<Contact> findByIdAndOwnerId(Long id, Long ownerId);
    void deleteByIdAndOwnerId(Long id, Long ownerId);
}
