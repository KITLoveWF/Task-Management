package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;




@RestController
public class UserController {
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/signup")
    ResponseEntity<User> newUser(@RequestBody User newUser) {
        newUser.setPassword(passwordEncoder.encode(newUser.getPassword()));
        return ResponseEntity.ok(userRepository.save(newUser));
    }
    @PutMapping("/user")
    ResponseEntity<User> updateUser(Authentication authentication, @RequestBody User userDetail) {
        User user = (User) authentication.getPrincipal();
        if(user == null){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        user.setEmail(userDetail.getEmail());
        user.setUsername(userDetail.getUsername());
        user.setName(userDetail.getName());
        user.setPassword(passwordEncoder.encode(userDetail.getPassword()));
        userRepository.save(user);    
        return ResponseEntity.ok(user);
    }
    @GetMapping("/user/me")
    ResponseEntity<User> getUserInfo(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(user);
    }
    
    
}
