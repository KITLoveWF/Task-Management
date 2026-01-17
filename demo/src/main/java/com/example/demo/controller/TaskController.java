package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.Task;
import com.example.demo.model.User;
import com.example.demo.repository.TaskRepository;



import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;






@RestController
public class TaskController {
    @Autowired
    private TaskRepository taskRepository;
    @PostMapping("/task")
    ResponseEntity<Task> createTask(@RequestBody Task task, Authentication authentication) {
        //TODO: process POST request
        System.out.println("Creating Task: " + task.getTitle() + ", " + task.getDescription() + ", " + task.getStatus()+"."+task.getCreatedDate());
        User user = (User) authentication.getPrincipal();
        task.setUser(user);
        return ResponseEntity.ok(taskRepository.save(task));
    }
    @PutMapping("/task/{id}")
    ResponseEntity<Task> updateTask(@PathVariable String id, @RequestBody Task taskDetail, Authentication authentication) {
        //TODO: process PUT request
        Task task = taskRepository.findById(Long.parseLong(id)).orElse(null);
        if (task == null) {
            return ResponseEntity.notFound().build();
        }
        task = taskDetail;
        User user = (User) authentication.getPrincipal();
        task.setUser(user);
        taskRepository.save(task);
        return ResponseEntity.ok(task);
    }
    @DeleteMapping("/task/{id}")
    ResponseEntity<Void> deleteTask(@PathVariable String id) {
        taskRepository.deleteById(Long.parseLong(id));
        return ResponseEntity.noContent().build();
    }
    @GetMapping("/tasks/user")
    public ResponseEntity<List<Task>> getTasksByUserId(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        Long id = user.getId();
        List<Task> tasks = taskRepository.findByUserId(id).orElse(null);
        return ResponseEntity.ok(tasks);
    }
    
    
    
    
}
