package com.example.employee.entity;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
@Entity
@Table(name = "employees")
public class Employee {
   @Id
   @GeneratedValue(strategy = GenerationType.IDENTITY)
   private Long id;
   @Column(nullable = false)
   private String firstName;
   @Column(nullable = false)
   private String lastName;
   @Column(nullable = false, unique = true)
   private String email;
   private String mobile;
   @Column(nullable = false)
   private String department;
   @Column(nullable = false)
   private String designation;
   @Column(nullable = false)
   private LocalDate dateOfJoining;
   @Column(nullable = false, precision = 12, scale = 2)
   private BigDecimal salary;
   @Enumerated(EnumType.STRING)
   @Column(nullable = false, length = 10)
   private EmployeeStatus status;
   public Long getId() { return id; }
   public void setId(Long id) { this.id = id; }
   public String getFirstName() { return firstName; }
   public void setFirstName(String v) { this.firstName = v; }
   public String getLastName() { return lastName; }
   public void setLastName(String v) { this.lastName = v; }
   public String getEmail() { return email; }
   public void setEmail(String v) { this.email = v; }
   public String getMobile() { return mobile; }
   public void setMobile(String v) { this.mobile = v; }
   public String getDepartment() { return department; }
   public void setDepartment(String v) { this.department = v; }
   public String getDesignation() { return designation; }
   public void setDesignation(String v) { this.designation = v; }
   public LocalDate getDateOfJoining() { return dateOfJoining; }
   public void setDateOfJoining(LocalDate v) { this.dateOfJoining = v; }
   public BigDecimal getSalary() { return salary; }
   public void setSalary(BigDecimal v) { this.salary = v; }
   public EmployeeStatus getStatus() { return status; }
   public void setStatus(EmployeeStatus v) { this.status = v; }
}