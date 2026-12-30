import { useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeStatusFilter from "../components/EmployeeStatusFilter.jsx";
import EmployeeTable from "../components/EmployeeTable.jsx";
const PAGE_SIZE = 6;
export default function EmployeeList({ employees = [], onRemove, onEdit, showStatusFilter = false }) {
 const navigate = useNavigate();
 const [currentPage, setCurrentPage] = useState(1);
 const [view, setView] = useState("cards");
 const [statusFilter, setStatusFilter] = useState("ALL");
const filteredEmployees =
 statusFilter === "ALL"
   ? employees
   : employees.filter((e) => String(e.status).toUpperCase() === statusFilter);
 const totalPages = Math.ceil(filteredEmployees.length / PAGE_SIZE);
 const startIndex = (currentPage - 1) * PAGE_SIZE;
 const displayedEmployees = filteredEmployees.slice(startIndex, startIndex + PAGE_SIZE);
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
<div className="view-toggle">
<button type="button" disabled={view === "cards"} onClick={() => setView("cards")}>Cards</button>
<button type="button" disabled={view === "table"} onClick={() => setView("table")}>Table</button>
</div>
{showStatusFilter && (
<EmployeeStatusFilter
   value={statusFilter}
   onChange={(value) => { setStatusFilter(value); setCurrentPage(1); }}
 />
)}
     {filteredEmployees.length === 0 ? (
<p>No employees yet.</p>
     ) : (
<>
{view === "table" && (
<EmployeeTable
   employees={displayedEmployees}
   onView={openProfile}
   onEdit={onEdit}
   onRemove={onRemove && removeEmployee}
 />
)}
<div className="employee-list" style={view === "table" ? { display: "none" } : undefined}>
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
<button type="button" onClick={() => openProfile(emp)}>
                     View
</button>
                   {onEdit && (
<button type="button" onClick={() => onEdit(emp)}>
                       Edit
</button>
                   )}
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