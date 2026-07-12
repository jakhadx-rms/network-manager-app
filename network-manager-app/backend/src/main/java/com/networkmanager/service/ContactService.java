package com.networkmanager.service;

import com.networkmanager.dto.ContactRequest;
import com.networkmanager.model.Contact;
import com.networkmanager.repository.ContactRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.NoSuchElementException;

@Service
@RequiredArgsConstructor
public class ContactService {

    private final ContactRepository contactRepository;
    private final CurrentAdminProvider currentAdminProvider;

    public List<Contact> getAll() {
        return contactRepository.findByOwnerIdOrderByCreatedAtDesc(currentAdminProvider.getCurrentAdminId());
    }

    public Contact getOne(Long id) {
        return contactRepository.findByIdAndOwnerId(id, currentAdminProvider.getCurrentAdminId())
                .orElseThrow(() -> new NoSuchElementException("Contact not found"));
    }

    public Contact create(ContactRequest request) {
        Contact contact = new Contact();
        applyRequest(contact, request);
        contact.setOwnerId(currentAdminProvider.getCurrentAdminId());
        return contactRepository.save(contact);
    }

    public Contact update(Long id, ContactRequest request) {
        Contact contact = getOne(id);
        applyRequest(contact, request);
        return contactRepository.save(contact);
    }

    public void delete(Long id) {
        Long ownerId = currentAdminProvider.getCurrentAdminId();
        // ensures a contact belonging to someone else can never be deleted
        getOne(id);
        contactRepository.deleteByIdAndOwnerId(id, ownerId);
    }

    private void applyRequest(Contact contact, ContactRequest request) {
        contact.setName(request.getName());
        contact.setPhoneNumber(request.getPhoneNumber());
        contact.setDomainField(request.getDomainField());
        contact.setHelpingPossibility(request.getHelpingPossibility());
    }
}
