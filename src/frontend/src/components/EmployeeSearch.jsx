import  {useState} from "react";
import{useNavigate} from "react-router-dom";
import "./EmployeeSearch.css";
 
export default function EmployeeSearch({employees = [], onSelectEmployee}){
 
  const[searchTerm, setSearchTerm] =useState("");
  const [showResults, setShowResults] = useState(false);
 
  const navigate =useNavigate();
  //filter employees using their employee ID
 
  const filteredEmployees = employees.filter((employee) => {
    const employeeID=employee.employeeID ?? employee.id;
    return employeeID?.toString().toLowerCase().includes(searchTerm.trim().toLowerCase())
  })
 
 
  //input handling
 
  const handleSearchChange =(value) => {
    setSearchTerm(value);
    setShowResults(value.trim() !== "");
  };
 
 
 
//opening selected employee profile
 
const openEmployeeProfile =(employee) => {
  if(onSelectEmployee){
    onSelectEmployee(employee);
  }
  setSearchTerm("");
  setShowResults(false);
  navigate(`/employee/${employee.id}`);
}
 
 
 
//
 
return(
 
<div className = "employee-search-container">
  <div className ="employee-search-input">
    <input
    type ="text"
    placeholder="search by employee ID..."
    value= {searchTerm}
    onChange={(event)=> handleSearchChange(event.target.value)
 
    }
    />
 
  </div>
{showResults && (
  <div className ="employee-search-results">
    {filteredEmployees.length >0 ?(filteredEmployees.map((employee) => ( <div key={employee.employeeID ?? employee.id} className="employee-search-result" onClick={() => openEmployeeProfile(employee)} >
 
      <div className ="employee-result-info">
        <strong>
          {employee.name}
        </strong>
        <span>
          Employee ID : {employee.employeeID ?? employee.id}
        </span>
       
</div>
 
 </div>
    ))
    ) : (
      <div className ="employee-no-results"> No Employee Found
     
     
     
       </div>
       
   
     
    )}
 
 
</div>
 
  )}
  </div>
 
 
 
);
 
 
 
 
 
 
 
}
