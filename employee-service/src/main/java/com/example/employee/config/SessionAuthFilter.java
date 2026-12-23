package com.example.employee.config;

import jakarta.servlet.FilterChain;

import jakarta.servlet.ServletException;

import jakarta.servlet.http.HttpServletRequest;

import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;

import java.util.List;

import org.springframework.http.HttpHeaders;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

import org.springframework.security.core.authority.SimpleGrantedAuthority;

import org.springframework.security.core.context.SecurityContext;

import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.web.filter.OncePerRequestFilter;

public class SessionAuthFilter extends OncePerRequestFilter {

    private final AuthClient authClient;

    public SessionAuthFilter(AuthClient authClient) {

        this.authClient = authClient;

    }

    @Override

    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)

            throws ServletException, IOException {

        String cookies = request.getHeader(HttpHeaders.COOKIE);

        if (cookies != null && cookies.contains("JSESSIONID=") && request.getRequestURI().startsWith("/api/")) {

            authClient.session(cookies).ifPresent(session -> {
               String role = "ADMIN".equals(session.role()) ? "ROLE_ADMIN" : "ROLE_EMPLOYEE";
               SecurityContext context = SecurityContextHolder.createEmptyContext();
               context.setAuthentication(UsernamePasswordAuthenticationToken.authenticated(
                       session.username(), null, List.of(new SimpleGrantedAuthority(role))));
               SecurityContextHolder.setContext(context);
           });

        }

        chain.doFilter(request, response);

    }

}