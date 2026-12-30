package com.example.employee.dto;

import com.example.employee.entity.Employee;

import com.example.employee.entity.EmployeeStatus;

import java.math.BigDecimal;

import java.time.LocalDate;

public record EmployeeResponse(Long id, String firstName, String lastName, String email, String mobile,

        String department, String designation, LocalDate dateOfJoining, BigDecimal salary,

        EmployeeStatus status) {

    public static EmployeeResponse from(Employee e) {

        return new EmployeeResponse(e.getId(), e.getFirstName(), e.getLastName(), e.getEmail(), e.getMobile(),

                e.getDepartment(), e.getDesignation(), e.getDateOfJoining(), e.getSalary(), e.getStatus());

    }
public EmployeeResponse withoutSalary() {
       return new EmployeeResponse(id, firstName, lastName, email, mobile,
               department, designation, dateOfJoining, null, status);
   }
}