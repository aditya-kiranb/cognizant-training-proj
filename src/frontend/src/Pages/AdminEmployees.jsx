import { useState } from "react";
import EmployeeList from "./EmployeeList.jsx";
import "../components/EmployeeSearch.css";
const empty = {
 firstName: "", lastName: "", email: "", mobile: "", department: "",
 designation: "", dateOfJoining: "", salary: "", status: "ACTIVE",
};
const labels = {
 firstName: "First Name", lastName: "Last Name", email: "Email", mobile: "Mobile",
 department: "Department", designation: "Designation", dateOfJoining: "Date of Joining", salary: "Salary",
};
async function send(url, method, body, retry = true) {
 const token = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]*)/);
 const res = await fetch(url, {
   method,
   credentials: "include",
   headers: {
     "Content-Type": "application/json",
     ...(token && { "X-XSRF-TOKEN": decodeURIComponent(token[1]) }),
   },
   body: body && JSON.stringify(body),
 });
 // A first 403 can mean the security token was missing, so try once more
 if (res.status === 403 && retry) return send(url, method, body, false);
 return res;
}
export default function AdminEmployees({ employees, setEmployees }) {
 const [form, setForm] = useState(empty);
 const [message, setMessage] = useState("");
 async function add(e) {
   e.preventDefault();
   const res = await send("/api/employees", "POST", form);
   const data = await res.json().catch(() => ({}));
   if (!res.ok) return setMessage(data.message || `Add failed (${res.status})`);
   setEmployees([...employees, data]);
   setForm(empty);
   setMessage("");
 }
 async function remove(emp) {
   if (!window.confirm(`Remove ${emp.firstName} ${emp.lastName}?`)) return;
   const res = await send(`/api/employees/${emp.id}`, "DELETE");
   if (!res.ok) return setMessage(`Remove failed (${res.status})`);
   setEmployees(employees.filter((x) => x.id !== emp.id));
 }
 return (
<section style={{ marginTop: 24 }}>
<h2>Add employee</h2>
<form onSubmit={add} style={{ display: "grid", gap: 8 }}>
       {Object.keys(empty).filter((k) => k !== "status").map((key) => (
<input
           key={key}
           placeholder={labels[key]}
           aria-label={labels[key]}
           type={key === "dateOfJoining" ? "date" : key === "salary" ? "number" : key === "email" ? "email" : "text"}
           required={key !== "mobile"}
           value={form[key]}
           onChange={(e) => setForm({ ...form, [key]: e.target.value })}
         />
       ))}
<select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
<option value="ACTIVE">Active</option>
<option value="INACTIVE">Inactive</option>
</select>
<button type="submit">Add</button>
</form>
     {message && <p role="alert" style={{ color: "crimson" }}>{message}</p>}
<EmployeeList employees={employees} onRemove={remove} />
</section>
 );
}