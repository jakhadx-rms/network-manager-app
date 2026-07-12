package com.networkmanager.dto;

import com.networkmanager.model.TaskCategory;
import com.networkmanager.model.TaskStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class TaskRequest {
    @NotBlank
    private String title;

    private String description;

    @NotNull
    private TaskCategory category;

    private TaskStatus status;

    private LocalDate dueDate;
}
