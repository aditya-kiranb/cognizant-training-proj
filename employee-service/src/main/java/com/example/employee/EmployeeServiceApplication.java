package com.example.employee;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.security.servlet.UserDetailsServiceAutoConfiguration;
@SpringBootApplication(exclude = UserDetailsServiceAutoConfiguration.class)
public class EmployeeServiceApplication {
   public static void main(String[] args) {
       SpringApplication.run(EmployeeServiceApplication.class, args);
   }
}