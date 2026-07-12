package com.networkmanager.dto;

import com.networkmanager.model.HelpingPossibility;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ContactRequest {
    @NotBlank
    private String name;

    @NotBlank
    private String phoneNumber;

    private String domainField;

    @NotNull
    private HelpingPossibility helpingPossibility;
}
