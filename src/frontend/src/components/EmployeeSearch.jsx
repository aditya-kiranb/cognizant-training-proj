import { useState } from "react";
 
import { useNavigate } from "react-router-dom";
import "./EmployeeSearch.css";
 
 
 
function EmployeeSearch({ employees = [] }) {
 
    const [searchTerm, setSearchTerm] = useState("");
 
    const [showResults, setShowResults] = useState(false);
 
 
 
    const navigate = useNavigate();
 
 
 
    const filteredEmployees = employees.filter((employee) => {
 const search = searchTerm.trim().toLowerCase();
 const id = String(employee.id ?? "").toLowerCase();
 const fullName = `${employee.firstName ?? ""} ${employee.lastName ?? ""}`.toLowerCase();
 const department = String(employee.department ?? "").toLowerCase();
 const email = String(employee.email ?? "" ).toLowerCase();
 const employmentStatus = String(employee.employmentStatus ?? "").toLowerCase();
 
 return id === search || fullName.includes(search) || department.includes(search) || email.includes(search) || employmentStatus.includes(search);
});
 
 
 
    const handleSearchChange = (e) => {
 
        setSearchTerm(e.target.value);
 
        setShowResults(e.target.value.trim()!= " ");
 
    };
 
 
 
    const handleEmployeeClick = (employee) => {
 
        navigate(`/employee/${employee.id}`);
 
        setShowResults(false);
 
    };
 
 
 
    return (
 
        <div className="employee-search">
 
            <input
 
                type="text"
 
                placeholder="Search by employee ID, name, email, employment status or department..."
 
                value={searchTerm}
 
                onChange={handleSearchChange}
 
            />
 
 
 
            {showResults && searchTerm.trim() !== "" && (
 
                <div className="search-results">
 
                    {filteredEmployees.length > 0 ? (
 
                        filteredEmployees.map((employee) => (
 
                            <div
 
                                key={employee.id}
 
                                className="search-result"
 
                                onClick={() => handleEmployeeClick(employee)}
 
                            >
 
                                <span>{employee.id}</span>
                                <strong>{employee.firstName} {employee.lastName}</strong>
 
                                <span>{employee.department}</span>
                                <span>{employee.email}</span>
                               <span className = {`employee-status ${employee.status?.toUpperCase() == "ACTIVE" ? "status-active" : "status-terminate"}`}> Status: {employee.status?.toUpperCase() ||"INACTIVE"} </span>                      </div>
 
  ))
 
                    ) : (
 
                        <p>No employees found.</p>
 
                    )}
 
                </div>
 
            )}
 
        </div>
 
    );
 
}
 
 
 
export default EmployeeSearch;