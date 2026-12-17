package com.example.employee.service;
import com.example.employee.dto.EmployeeRequest;
import com.example.employee.dto.EmployeeResponse;
import com.example.employee.entity.Employee;
import com.example.employee.exception.DuplicateEmailException;
import com.example.employee.exception.EmployeeNotFoundException;
import com.example.employee.repository.EmployeeRepository;
import com.example.employee.repository.EmployeeSpecifications;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service
@Transactional
public class EmployeeService {
   private static final Logger log = LoggerFactory.getLogger(EmployeeService.class);
   private final EmployeeRepository repository;
   public EmployeeService(EmployeeRepository repository) {
       this.repository = repository;
   }
   public List<EmployeeResponse> findAll() {
       return repository.findAll(Sort.by("id")).stream().map(EmployeeResponse::from).toList();
   }
   public EmployeeResponse findById(Long id) {
       return EmployeeResponse.from(get(id));
   }
   public List<EmployeeResponse> search(String keyword) {
       if (keyword == null || keyword.isBlank()) {
           return findAll();
       }
       return repository.findAll(EmployeeSpecifications.matches(keyword), Sort.by("id")).stream()
               .map(EmployeeResponse::from).toList();
   }
   public EmployeeResponse create(EmployeeRequest request) {
       if (repository.existsByEmailIgnoreCase(request.email())) {
           throw new DuplicateEmailException(request.email());
       }
       Employee saved = repository.save(apply(new Employee(), request));
log.info("Created employee id={}", saved.getId());
       return EmployeeResponse.from(saved);
   }
   public EmployeeResponse update(Long id, EmployeeRequest request) {
       Employee employee = get(id);
       if (repository.existsByEmailIgnoreCaseAndIdNot(request.email(), id)) {
           throw new DuplicateEmailException(request.email());
       }
       Employee saved = repository.save(apply(employee, request));
log.info("Updated employee id={}", id);
       return EmployeeResponse.from(saved);
   }
   public void delete(Long id) {
       repository.delete(get(id));
log.info("Deleted employee id={}", id);
   }
   private Employee get(Long id) {
       return repository.findById(id).orElseThrow(() -> new EmployeeNotFoundException(id));
   }
   private Employee apply(Employee e, EmployeeRequest r) {
       e.setFirstName(r.firstName().trim());
       e.setLastName(r.lastName().trim());
       e.setEmail(r.email().toLowerCase());
       e.setMobile(r.mobile());
       e.setDepartment(r.department().trim());
       e.setDesignation(r.designation().trim());
       e.setDateOfJoining(r.dateOfJoining());
       e.setSalary(r.salary());
       e.setStatus(r.status());
       return e;
   }
}