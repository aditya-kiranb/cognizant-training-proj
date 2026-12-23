package com.example.employee.repository;
import com.example.employee.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
public interface EmployeeRepository extends JpaRepository<Employee, Long>, JpaSpecificationExecutor<Employee> {
   boolean existsByEmailIgnoreCase(String email);
   boolean existsByEmailIgnoreCaseAndIdNot(String email, Long id);
}