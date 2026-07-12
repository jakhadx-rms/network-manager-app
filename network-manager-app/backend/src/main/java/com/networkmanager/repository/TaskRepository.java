package com.networkmanager.repository;

import com.networkmanager.model.Task;
import com.networkmanager.model.TaskCategory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByOwnerIdOrderByCreatedAtDesc(Long ownerId);
    List<Task> findByOwnerIdAndCategoryOrderByCreatedAtDesc(Long ownerId, TaskCategory category);
    Optional<Task> findByIdAndOwnerId(Long id, Long ownerId);
    void deleteByIdAndOwnerId(Long id, Long ownerId);
}
