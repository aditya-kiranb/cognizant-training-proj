package com.example.employee.controller;
import com.example.employee.dto.EmployeeRequest;
import com.example.employee.dto.EmployeeResponse;
import com.example.employee.service.EmployeeService;
import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;
@RestController
@RequestMapping("/api/employees")
public class EmployeeController {
   private final EmployeeService service;
   public EmployeeController(EmployeeService service) {
       this.service = service;
   }
   @GetMapping

    public List<EmployeeResponse> findAll(Authentication auth) {

        return service.findAll().stream().map(e -> visibleTo(e, auth)).toList();

    }

    @GetMapping("/search")

    public List<EmployeeResponse> search(@RequestParam String keyword, Authentication auth) {

        return service.search(keyword).stream().map(e -> visibleTo(e, auth)).toList();

    }

    @GetMapping("/{id}")

    public EmployeeResponse findById(@PathVariable Long id, Authentication auth) {

        return visibleTo(service.findById(id), auth);

    }

    private EmployeeResponse visibleTo(EmployeeResponse employee, Authentication auth) {

        boolean admin = auth.getAuthorities().stream()

                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN") || a.getAuthority().equals("ADMIN"));

        return admin ? employee : employee.withoutSalary();

    }
 
   @PostMapping
   public ResponseEntity<EmployeeResponse> create(@Valid @RequestBody EmployeeRequest request) {
       EmployeeResponse created = service.create(request);
       return ResponseEntity.created(URI.create("/api/employees/" + created.id())).body(created);
   }
   @PutMapping("/{id}")
   public EmployeeResponse update(@PathVariable Long id, @Valid @RequestBody EmployeeRequest request) {
       return service.update(id, request);
   }
   @DeleteMapping("/{id}")
   @ResponseStatus(HttpStatus.NO_CONTENT)
   public void delete(@PathVariable Long id) {
       service.delete(id);
   }
}