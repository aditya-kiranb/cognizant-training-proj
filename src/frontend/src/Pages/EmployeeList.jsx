// Read-only unless onRemove is given (admins only).
export default function EmployeeList({ employees, onRemove }) {
  return (
    <>
      <h2>All employees</h2>
      {employees.length === 0 && <p>No employees yet.</p>}
      {employees.map((emp) => (
        <p key={emp.id}>
          {emp.firstName} {emp.lastName} ({emp.department}, {emp.status}){" "}
          {onRemove && <button onClick={() => onRemove(emp)}>Remove</button>}
        </p>
      ))}
    </>
  );
}
