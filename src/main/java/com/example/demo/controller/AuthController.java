package com.example.demo.controller;
import java.util.Map;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
@RestController
@RequestMapping("/api/auth")
public class AuthController {
   @GetMapping("/me")
public Map<String, String> me(Authentication authentication) {
   boolean admin = authentication.getAuthorities().stream()
           .anyMatch(a -> a.getAuthority().endsWith("ADMIN"));
   return Map.of("username", authentication.getName(), "role", admin ? "ADMIN" : "EMPLOYEE");
}
}