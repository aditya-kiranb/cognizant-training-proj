import { useEffect, useState } from "react";
 
import { useNavigate } from "react-router-dom";
import "./EmployeeSearch.css";
 
 
 
function EmployeeSearch() {
 
    const [searchTerm, setSearchTerm] = useState("");
 
    const [showResults, setShowResults] = useState(false);
 
 
 
    const navigate = useNavigate();
 
 
 
    const [results, setResults] = useState([]);
const term = searchTerm.trim();
useEffect(() => {
 if (!term) return;
 const controller = new AbortController();
 fetch(`/api/employees/search?keyword=${encodeURIComponent(term)}`, {
   credentials: "include",
   signal: controller.signal,
 })
   .then((res) => (res.ok ? res.json() : []))
   .then(setResults)
   .catch(() => {});
 return () => controller.abort();
}, [term]);
const filteredEmployees = term ? results : [];
 
 
 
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
 {searchTerm && (
<button type="button" onClick={() => { setSearchTerm(""); setResults([]); setShowResults(false); }}>
   Clear Search
</button>
)}
 
 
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