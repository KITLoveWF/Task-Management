package com.example.demo.controller;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.Request.LoginRequest;
import com.example.demo.dto.Response.LoginResponse;
import com.example.demo.model.RefreshToken;
import com.example.demo.model.User;
import com.example.demo.repository.RefreshTokenRepository;
import com.example.demo.repository.UserRepository;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;


import com.example.demo.service.JWTService;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
@RestController
public class AuthController {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private JWTService jwtService;

    @Autowired
    private RefreshTokenRepository refreshTokenRepository;
    
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest loginRequest) {
        
        User userTemporary = userRepository.findByEmail(loginRequest.getEmail()).orElse(null);
        if (userTemporary == null) {
            return ResponseEntity.badRequest().body(new LoginResponse(null, "Email is not correct"));
        }
        if (!passwordEncoder.matches(loginRequest.getPassword(), userTemporary.getPassword())) {
            return ResponseEntity.badRequest().body(new LoginResponse(null,  "Password is not correct"));
        }
        String accessToken = jwtService.generateAccessToken(userTemporary.getEmail(), userTemporary.getId());
        String refreshToken = jwtService.generateRefreshToken(userTemporary.getEmail());
        RefreshToken refreshTokenEntity = new RefreshToken();
        refreshTokenEntity.setToken(refreshToken);
        // refreshTokenEntity.setExpiriedTime(jwtService.getRefreshTokenExpiryTime());
        refreshTokenEntity.setUser(userTemporary);
        refreshTokenRepository.save(refreshTokenEntity);

        ResponseCookie refreshTokenCookie = ResponseCookie.from("refreshToken", refreshToken)
                                            .httpOnly(true)
                                            .path("/")
                                            .maxAge(7 * 24 * 60 * 60) // 7 days
                                            .build();
        return ResponseEntity.ok().header("Set-Cookie", refreshTokenCookie.toString()).body(new LoginResponse(accessToken, "Login successful"));
    }
    @PostMapping("/refresh-token")
    public ResponseEntity<LoginResponse> refreshToken(HttpServletRequest request) {
        String refreshToken = null;
        if(request.getCookies() != null) {
            for (var cookie : request.getCookies()) {
                if (cookie.getName().equals("refreshToken")) {
                    refreshToken = cookie.getValue();
                }
            }
        }
        if(refreshToken == null) {
            return ResponseEntity.badRequest().body(new LoginResponse(null, "Refresh token is missing"));
        }
        RefreshToken refreshTokenEntity = refreshTokenRepository.findByToken(refreshToken).orElse(null);
        if (refreshTokenEntity == null) {
            return ResponseEntity.badRequest().body(new LoginResponse(null, "Invalid refresh token"));
        }
        String accessToken = jwtService.generateAccessToken(refreshTokenEntity.getUser().getEmail(), refreshTokenEntity.getUser().getId());
        return ResponseEntity.ok(new LoginResponse(accessToken, "Token refreshed successfully"));
    }
    
    @PostMapping("/logout")
    public ResponseEntity<String> logout(HttpServletRequest request, HttpServletResponse response) {
        String refreshToken = null;

        // Retrieve the refresh token from cookies
        if(request.getCookies() != null) {
            for (var cookie : request.getCookies()) {
                if (cookie.getName().equals("refreshToken")) {
                    refreshToken = cookie.getValue();
                    break;
                }
            }
        }
        if(refreshToken == null) {
            return ResponseEntity.ok("Logout successfully");
        }
        // Delete the refresh token from the database
        RefreshToken refreshTokenEntity = refreshTokenRepository.findByToken(refreshToken).orElse(null);
        if (refreshTokenEntity == null) {
            return ResponseEntity.badRequest().body("Invalid refresh token");
        }
        refreshTokenRepository.delete(refreshTokenEntity);
        // Clear the refresh token cookie
        Cookie cookie = new Cookie("refreshToken", null);
        cookie.setHttpOnly(true);
        cookie.setSecure(false); // Set to true in production with HTTPS
        cookie.setPath("/");
        cookie.setMaxAge(0);
        response.addCookie(cookie);
        return ResponseEntity.ok("Logout successfully");
    }
    
    

    
}
