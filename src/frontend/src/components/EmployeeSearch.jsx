import { useState } from "react";

import { useNavigate } from "react-router-dom";

 

function EmployeeSearch({ employees = [] }) {

    const [searchTerm, setSearchTerm] = useState("");

    const [showResults, setShowResults] = useState(false);

 

    const navigate = useNavigate();

 

    const filteredEmployees = employees.filter((employee) => {

  const search = searchTerm.trim().toLowerCase();

  const id = String(employee.id ?? "");

  const fullName = `${employee.firstName ?? ""} ${employee.lastName ?? ""}`.toLowerCase();

  const email = String(employee.email ?? "").toLowerCase();

  const department = String(employee.department ?? "").toLowerCase();
  const status = String(employee.status ?? "").toLowerCase();

  return (

    id === search ||

    fullName.includes(search) ||

    email.includes(search) ||

    department.includes(search) || status === search

  );

});
 

 

    const handleSearchChange = (e) => {

        setSearchTerm(e.target.value);

        setShowResults(true);

    };

 

    const handleEmployeeClick = (employee) => {

        navigate(`/employee/${employee.id}`);

        setShowResults(false);

    };

 

    return (

        <div className="employee-search">

            <input

                type="text"

                placeholder="Search by ID, name, email, or department..."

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

                            </div>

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