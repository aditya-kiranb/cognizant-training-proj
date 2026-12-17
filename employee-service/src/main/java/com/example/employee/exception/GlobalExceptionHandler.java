package com.example.employee.exception;

import com.example.employee.dto.ApiError;

import jakarta.servlet.http.HttpServletRequest;

import java.util.stream.Collectors;

import org.slf4j.Logger;

import org.slf4j.LoggerFactory;

import org.springframework.dao.DataIntegrityViolationException;

import org.springframework.http.HttpStatus;

import org.springframework.http.ResponseEntity;

import org.springframework.http.converter.HttpMessageNotReadableException;

import org.springframework.web.ErrorResponse;

import org.springframework.web.bind.MethodArgumentNotValidException;

import org.springframework.web.bind.annotation.ExceptionHandler;

import org.springframework.web.bind.annotation.RestControllerAdvice;

import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

@RestControllerAdvice

public class GlobalExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    @ExceptionHandler(EmployeeNotFoundException.class)

    public ResponseEntity<ApiError> notFound(EmployeeNotFoundException ex, HttpServletRequest request) {

        return build(HttpStatus.NOT_FOUND, ex.getMessage(), request);

    }

    @ExceptionHandler(DuplicateEmailException.class)

    public ResponseEntity<ApiError> duplicate(DuplicateEmailException ex, HttpServletRequest request) {

        return build(HttpStatus.CONFLICT, ex.getMessage(), request);

    }

    @ExceptionHandler(DataIntegrityViolationException.class)

    public ResponseEntity<ApiError> integrity(DataIntegrityViolationException ex, HttpServletRequest request) {

        return build(HttpStatus.CONFLICT, "The data conflicts with an existing record", request);

    }

    @ExceptionHandler(MethodArgumentNotValidException.class)

    public ResponseEntity<ApiError> invalid(MethodArgumentNotValidException ex, HttpServletRequest request) {

        String message = ex.getBindingResult().getFieldErrors().stream()

                .map(e -> e.getField() + " " + e.getDefaultMessage())

                .sorted()

                .collect(Collectors.joining(", "));

        return build(HttpStatus.BAD_REQUEST, message, request);

    }

    @ExceptionHandler({HttpMessageNotReadableException.class, MethodArgumentTypeMismatchException.class})

    public ResponseEntity<ApiError> unreadable(Exception ex, HttpServletRequest request) {

        return build(HttpStatus.BAD_REQUEST, "The request contains an invalid value or malformed JSON", request);

    }

    @ExceptionHandler(Exception.class)

    public ResponseEntity<ApiError> other(Exception ex, HttpServletRequest request) {

        // Keep Spring's own status for things like 405 or an unknown path

        if (ex instanceof ErrorResponse response) {

            HttpStatus status = HttpStatus.valueOf(response.getStatusCode().value());

            return build(status, response.getBody().getDetail(), request);

        }

        log.error("Unhandled error on {}", request.getRequestURI(), ex);

        return build(HttpStatus.INTERNAL_SERVER_ERROR, "Unexpected error", request);

    }

    private ResponseEntity<ApiError> build(HttpStatus status, String message, HttpServletRequest request) {

        return ResponseEntity.status(status).body(ApiError.of(status, message, request.getRequestURI()));

    }

}