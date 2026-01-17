package com.example.demo.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.model.Task;
public interface TaskRepository extends JpaRepository<Task, Long> {
    Optional<List<Task>> findByUserId(Long userId);
    
}
