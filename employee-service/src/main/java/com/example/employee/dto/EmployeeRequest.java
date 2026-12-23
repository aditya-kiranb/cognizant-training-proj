package com.example.employee.dto;
import com.example.employee.entity.EmployeeStatus;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
public record EmployeeRequest(
       @NotBlank String firstName,
       @NotBlank String lastName,
       @NotBlank @Email String email,
       @Pattern(regexp = "^$|^[0-9+\\- ]{7,20}$", message = "must be a valid phone number") String mobile,
       @NotBlank String department,
       @NotBlank String designation,
       @NotNull LocalDate dateOfJoining,
       @NotNull @PositiveOrZero @Digits(integer = 10, fraction = 2) BigDecimal salary,
       @NotNull EmployeeStatus status) {
}