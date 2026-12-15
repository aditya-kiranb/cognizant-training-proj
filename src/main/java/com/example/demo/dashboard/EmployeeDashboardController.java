package com.example.demo.dashboard;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Minimal protected endpoint backing the Employee Dashboard landing page. Access rules
 * for /api/employee/** live in SecurityConfig.
 */
@RestController
@RequestMapping("/api/employee")
public class EmployeeDashboardController {

	record DashboardResponse(String username, List<String> roles, String message) {
	}

	@GetMapping("/dashboard")
	public DashboardResponse dashboard(Authentication authentication) {
		List<String> roles = authentication.getAuthorities().stream().map(a -> a.getAuthority()).toList();
		return new DashboardResponse(authentication.getName(), roles, "Welcome to the Employee Dashboard");
	}
}
