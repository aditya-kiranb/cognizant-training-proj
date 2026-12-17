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
@RestController
@RequestMapping("/api/employees")
public class EmployeeController {
   private final EmployeeService service;
   public EmployeeController(EmployeeService service) {
       this.service = service;
   }
   @GetMapping
   public List<EmployeeResponse> findAll() {
       return service.findAll();
   }
   @GetMapping("/search")
   public List<EmployeeResponse> search(@RequestParam String keyword) {
       return service.search(keyword);
   }
   @GetMapping("/{id}")
   public EmployeeResponse findById(@PathVariable Long id) {
       return service.findById(id);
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