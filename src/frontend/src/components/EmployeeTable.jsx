import "./EmployeeTable.css";
export default function EmployeeTable({ employees, onView, onEdit, onRemove }) {
 return (
<div className="employee-table-wrap">
<table className="employee-table">
<thead>
<tr>
<th>ID</th><th>Name</th><th>Email</th><th>Department</th>
<th>Designation</th><th>Status</th><th>Actions</th>
</tr>
</thead>
<tbody>
         {employees.map((emp) => (
<tr key={emp.id}>
<td>{emp.id}</td>
<td>{emp.firstName} {emp.lastName}</td>
<td>{emp.email}</td>
<td>{emp.department}</td>
<td>{emp.designation}</td>
<td><span className={`status-pill ${String(emp.status).toLowerCase()}`}>{emp.status}</span></td>
<td>
<button type="button" onClick={() => onView(emp)}>View</button>
               {onEdit && <button type="button" onClick={() => onEdit(emp)}>Edit</button>}
               {onRemove && <button type="button" className="btn-remove" onClick={() => onRemove(emp)}>Remove</button>}
</td>
</tr>
         ))}
</tbody>
</table>
</div>
 );
}