package com.example.demo.service;


import java.util.Date;
import java.util.HashMap;
import java.util.Map;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;


@Service
public class JWTService {
    @Value("${spring.security.jwt.secret-key}")
    private String SECRET;
    @Value("${spring.security.jwt.expiration-access-token}")
    private Long EXPIRATION_ACCESS_TOKEN;
    @Value("${spring.security.jwt.expiration-refresh-token}")
    private Long EXPIRATION_REFRESH_TOKEN;

    @Autowired
    private UserRepository userRepository;

    public String generateRefreshToken(String email) {
        Map<String,Object> claims = new HashMap<>();
        claims.put("type", "refresh_token");
        return createToken(claims, email, EXPIRATION_REFRESH_TOKEN);
    }
    public String generateAccessToken(String email, Long userId) {
        Map<String,Object> claims = new HashMap<>();
        claims.put("type", "access_token");
        claims.put("userId", userId);
        return createToken(claims, email, EXPIRATION_ACCESS_TOKEN);
    }
    public String createToken(Map<String,Object> claims, String subject, Long time){
        return Jwts.builder()
                .setClaims(claims)
                .setSubject(subject)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + time)) 
                .signWith(getSigningKey())
                .compact();
    }
    private SecretKey getSigningKey(){
        byte[] keyBytes = Decoders.BASE64.decode(SECRET);
        return Keys.hmacShaKeyFor(keyBytes);
    }
    // public Instant getRefreshTokenExpiryTime() {
    //     return Instant.now().plusMillis(EXPIRATION_REFRESH_TOKEN);
    // }
    private Claims extractAllClaims(String accessToken){
        return Jwts.parser()
                   .verifyWith(getSigningKey())
                   .build()
                   .parseSignedClaims(accessToken)
                   .getPayload();
    }
    private Date extractExpiration(String token){
        return extractAllClaims(token).getExpiration();
    }
    public String extractEmail(String token){
        return extractAllClaims(token).getSubject();
    }
    public Long extractUserId(String token){
        return extractAllClaims(token).get("userId", Long.class);
    }
    public boolean isTokenExpired(String token){
        return extractExpiration(token).before(new Date());
    }
    public boolean validateToken(String token){
        User user = userRepository.findByEmail(extractEmail(token)).orElse(null);
        return (user != null && !isTokenExpired(token));
    }
}
