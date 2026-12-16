package com.example.demo.security;

import java.io.IOException;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import com.fasterxml.jackson.databind.ObjectMapper;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.security.web.authentication.AuthenticationFailureHandler;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.security.web.authentication.logout.LogoutSuccessHandler;
import org.springframework.stereotype.Component;

/**
 * JSON responses for every authentication outcome, so a React/Angular frontend (or any
 * REST client) can react to them.
 *
 * <ul>
 * <li>login success: 200 + redirect URL (FR-AUTH-03)</li>
 * <li>login failure: 401 + one generic message regardless of the cause (FR-AUTH-04)</li>
 * <li>logout success: 200 + login URL (FR-AUTH-05)</li>
 * <li>unauthenticated access: 401 (FR-AUTH-06)</li>
 * <li>insufficient permissions: 403 (FR-AUTH-06)</li>
 * </ul>
 */
@Component
public class JsonSecurityHandlers implements AuthenticationEntryPoint, AccessDeniedHandler,
		AuthenticationSuccessHandler, AuthenticationFailureHandler, LogoutSuccessHandler {

	static final String DASHBOARD_URL = "/dashboard.html";
	static final String LOGIN_URL = "/login.html";
	static final String GENERIC_LOGIN_ERROR = "Invalid username or password";

	private final ObjectMapper objectMapper;

	public JsonSecurityHandlers(ObjectMapper objectMapper) {
		this.objectMapper = objectMapper;
	}

	@Override
	public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response,
			Authentication authentication) throws IOException {
		List<String> roles = authentication.getAuthorities().stream().map(a -> a.getAuthority()).toList();
		Map<String, Object> body = new LinkedHashMap<>();
		body.put("message", "Login successful");
		body.put("username", authentication.getName());
		body.put("roles", roles);
		body.put("redirectUrl", DASHBOARD_URL);
		write(response, HttpStatus.OK, body);
	}

	/**
	 * Deliberately ignores the exception type: unknown user, wrong password and disabled
	 * account all produce the identical response so nothing about the credentials leaks.
	 */
	@Override
	public void onAuthenticationFailure(HttpServletRequest request, HttpServletResponse response,
			AuthenticationException exception) throws IOException {
		write(response, HttpStatus.UNAUTHORIZED, Map.of("message", GENERIC_LOGIN_ERROR));
	}

	@Override
	public void onLogoutSuccess(HttpServletRequest request, HttpServletResponse response,
			Authentication authentication) throws IOException {
		Map<String, Object> body = new LinkedHashMap<>();
		body.put("message", "Logout successful");
		body.put("redirectUrl", LOGIN_URL);
		write(response, HttpStatus.OK, body);
	}

	@Override
	public void commence(HttpServletRequest request, HttpServletResponse response,
			AuthenticationException authException) throws IOException {
		write(response, HttpStatus.UNAUTHORIZED, Map.of("message", "Authentication required"));
	}

	@Override
	public void handle(HttpServletRequest request, HttpServletResponse response,
			AccessDeniedException accessDeniedException) throws IOException {
		write(response, HttpStatus.FORBIDDEN, Map.of("message", "Access denied"));
	}

	private void write(HttpServletResponse response, HttpStatus status, Map<String, Object> body)
			throws IOException {
		response.setStatus(status.value());
		response.setContentType(MediaType.APPLICATION_JSON_VALUE);
		response.setCharacterEncoding("UTF-8");
		objectMapper.writeValue(response.getWriter(), body);
	}
}
