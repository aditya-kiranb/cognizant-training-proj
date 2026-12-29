import { useState } from "react";

import { useNavigate } from "react-router-dom";

 

const PAGE_SIZE = 6;

 

export default function EmployeeList({ employees = [], onRemove }) {

    const navigate = useNavigate();

    const [currentPage, setCurrentPage] = useState(1);

 

    const totalPages = Math.ceil(employees.length / PAGE_SIZE);

 

    const startIndex = (currentPage - 1) * PAGE_SIZE;

 

    const displayedEmployees = employees.slice(

        startIndex,

        startIndex + PAGE_SIZE

    );

 

    function openProfile(emp) {

        navigate(`/employee/${emp.id}`);

    }

 

    function removeEmployee(emp) {

        onRemove(emp);

 

        if (displayedEmployees.length === 1 && currentPage > 1) {

            setCurrentPage(currentPage - 1);

        }

    }

 

    return (

        <section className="employee-list-section">

            <h2>All Employees</h2>

 

            {employees.length === 0 ? (

                <p>No employees yet.</p>

            ) : (

                <>

                    <div className="employee-list">

                        {displayedEmployees.map((emp) => (

                            <div className="employee-card" key={emp.id}>

                                <div

                                    className="employee-card-content"

                                    role="button"

                                    tabIndex={0}

                                    onClick={() => openProfile(emp)}

                                    onKeyDown={(e) => {

                                        if (e.key === "Enter") {

                                            openProfile(emp);

                                        }

                                    }}

                                >

                                    <h3>

                                        {emp.firstName} {emp.lastName}

                                    </h3>

 

                                    <p><strong>Employee ID:</strong> {emp.id}</p>

                                    <p><strong>Email:</strong> {emp.email || "N/A"}</p>

                                    <p><strong>Department:</strong> {emp.department || "N/A"}</p>

                                    <p><strong>Designation:</strong> {emp.designation || "N/A"}</p>

 

                                    <span

                                        className={`employee-status ${

                                            emp.status?.toUpperCase() === "ACTIVE"

                                                ? "status-active"

                                                : emp.status?.toUpperCase() === "TERMINATED"

                                                    ? "status-terminated"

                                                    : "status-unknown"

                                        }`}

                                    >

                                        Status: {emp.status?.toUpperCase() || "UNKNOWN"}

                                    </span>

                                </div>

 

                                {onRemove && (

                                    <div className="employee-card-actions">

                                        <button

                                            className="employee-remove-button"

                                            onClick={() => removeEmployee(emp)}

                                        >

                                            Remove

                                        </button>

                                    </div>

                                )}

                            </div>

                        ))}

                    </div>

 

                    {totalPages > 1 && (

                        <div className="employee-pagination">

                            <button

                                disabled={currentPage === 1}

                                onClick={() => setCurrentPage(currentPage - 1)}

                            >

                                Previous

                            </button>

 

                            <span>

                                Page {currentPage} of {totalPages}

                            </span>

 

                            <button

                                disabled={currentPage === totalPages}

                                onClick={() => setCurrentPage(currentPage + 1)}

                            >

                                Next

                            </button>

                        </div>

                    )}

                </>

            )}

        </section>

    );

}