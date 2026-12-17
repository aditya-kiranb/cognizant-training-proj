package com.example.employee.config;

import com.example.employee.dto.ApiError;

import com.fasterxml.jackson.databind.ObjectMapper;

import jakarta.servlet.http.HttpServletRequest;

import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;

import org.springframework.context.annotation.Bean;

import org.springframework.context.annotation.Configuration;

import org.springframework.http.HttpStatus;

import org.springframework.http.MediaType;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;

import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.web.SecurityFilterChain;

import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import org.springframework.security.web.csrf.CookieCsrfTokenRepository;

import org.springframework.security.web.csrf.CsrfTokenRequestAttributeHandler;

import org.springframework.http.HttpMethod;

@Configuration

public class SecurityConfig {

    @Bean

    SecurityFilterChain filterChain(HttpSecurity http, AuthClient authClient, ObjectMapper mapper) throws Exception {

        http

            .authorizeHttpRequests(auth -> auth

                .requestMatchers("/swagger-ui/**", "/swagger-ui.html", "/v3/api-docs/**").permitAll()

                .requestMatchers(HttpMethod.POST, "/api/employees/**").hasRole("ADMIN")
               .requestMatchers(HttpMethod.PUT, "/api/employees/**").hasRole("ADMIN")
               .requestMatchers(HttpMethod.DELETE, "/api/employees/**").hasRole("ADMIN")

                .anyRequest().authenticated())

            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

            .csrf(csrf -> csrf

                .csrfTokenRepository(CookieCsrfTokenRepository.withHttpOnlyFalse())

                .csrfTokenRequestHandler(new CsrfTokenRequestAttributeHandler())

                .sessionAuthenticationStrategy((authentication, request, response) -> { }))

            .addFilterBefore(new SessionAuthFilter(authClient), UsernamePasswordAuthenticationFilter.class)

            .exceptionHandling(e -> e

                .authenticationEntryPoint((request, response, ex) ->

                    write(mapper, request, response, HttpStatus.UNAUTHORIZED, "Please log in"))

                .accessDeniedHandler((request, response, ex) ->

                    write(mapper, request, response, HttpStatus.FORBIDDEN, "Access denied")));

        return http.build();

    }

    private static void write(ObjectMapper mapper, HttpServletRequest request, HttpServletResponse response,

            HttpStatus status, String message) throws IOException {

        response.setStatus(status.value());

        response.setContentType(MediaType.APPLICATION_JSON_VALUE);

        mapper.writeValue(response.getOutputStream(), ApiError.of(status, message, request.getRequestURI()));

    }

}