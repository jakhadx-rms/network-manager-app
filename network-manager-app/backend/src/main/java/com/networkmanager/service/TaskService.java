package com.networkmanager.service;

import com.networkmanager.dto.TaskRequest;
import com.networkmanager.model.Task;
import com.networkmanager.model.TaskCategory;
import com.networkmanager.model.TaskStatus;
import com.networkmanager.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.NoSuchElementException;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final CurrentAdminProvider currentAdminProvider;

    public List<Task> getAll() {
        return taskRepository.findByOwnerIdOrderByCreatedAtDesc(currentAdminProvider.getCurrentAdminId());
    }

    public List<Task> getByCategory(TaskCategory category) {
        return taskRepository.findByOwnerIdAndCategoryOrderByCreatedAtDesc(
                currentAdminProvider.getCurrentAdminId(), category);
    }

    public Task getOne(Long id) {
        return taskRepository.findByIdAndOwnerId(id, currentAdminProvider.getCurrentAdminId())
                .orElseThrow(() -> new NoSuchElementException("Task not found"));
    }

    public Task create(TaskRequest request) {
        Task task = new Task();
        applyRequest(task, request);
        task.setOwnerId(currentAdminProvider.getCurrentAdminId());
        if (task.getStatus() == null) {
            task.setStatus(TaskStatus.PENDING);
        }
        return taskRepository.save(task);
    }

    public Task update(Long id, TaskRequest request) {
        Task task = getOne(id);
        applyRequest(task, request);
        return taskRepository.save(task);
    }

    public void delete(Long id) {
        Long ownerId = currentAdminProvider.getCurrentAdminId();
        getOne(id);
        taskRepository.deleteByIdAndOwnerId(id, ownerId);
    }

    private void applyRequest(Task task, TaskRequest request) {
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setCategory(request.getCategory());
        task.setDueDate(request.getDueDate());
        if (request.getStatus() != null) {
            task.setStatus(request.getStatus());
        }
    }
}
