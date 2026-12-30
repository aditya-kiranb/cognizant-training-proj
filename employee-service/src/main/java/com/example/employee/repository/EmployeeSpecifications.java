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

            String escaped = value.toLowerCase().replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_");

            String pattern = "%" + escaped + "%";

            if (value.matches("\\d{1,18}")) {

                Predicate idMatch = cb.equal(root.get("id"), Long.parseLong(value));

                if (value.length() < 4) {

                    return idMatch;

                }

                return cb.or(idMatch, cb.like(root.get("mobile"), pattern, '\\'));

            }

            Predicate textMatch = cb.or(List.of("firstName", "lastName", "email", "mobile", "department", "designation")

                    .stream()

                    .map(field -> cb.like(cb.lower(root.get(field)), pattern, '\\'))

                    .toArray(Predicate[]::new));

            Predicate statusMatch = cb.like(cb.lower(root.get("status").as(String.class)), escaped + "%", '\\');

            return cb.or(textMatch, statusMatch);

        };

    }

}