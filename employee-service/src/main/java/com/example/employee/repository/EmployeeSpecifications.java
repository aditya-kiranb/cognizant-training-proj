package com.example.employee.repository;

import com.example.employee.entity.Employee;

import jakarta.persistence.criteria.Predicate;

import java.util.List;

import org.springframework.data.jpa.domain.Specification;

public final class EmployeeSpecifications {

    private EmployeeSpecifications() {

    }

    /** A number matches the ID exactly; text matches part of a field, ignoring case. */

    public static Specification<Employee> matches(String keyword) {

        return (root, query, cb) -> {

            String value = keyword.trim();

            if (value.matches("\\d{1,18}")) {

                return cb.equal(root.get("id"), Long.parseLong(value));

            }

            String escaped = value.toLowerCase().replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_");

            String pattern = "%" + escaped + "%";

            return cb.or(List.of("firstName", "lastName", "email", "department", "designation").stream()

                    .map(field -> cb.like(cb.lower(root.get(field)), pattern, '\\'))

                    .toArray(Predicate[]::new));

        };

    }

}
