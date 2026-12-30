import { useState } from "react";
import EmployeeList from "./EmployeeList.jsx";
import "../components/EmployeeSearch.css";
const empty = {
 firstName: "", lastName: "", email: "", mobile: "", department: "",
 designation: "", dateOfJoining: "", salary: "", status: "ACTIVE",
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
 const [success, setSuccess] = useState("");
const [editingId, setEditingId] = useState(null);
 function startEdit(emp) {
 setForm(Object.fromEntries(Object.keys(empty).map((k) => [k, emp[k] ?? ""])));
 setEditingId(emp.id);
 setMessage("");
 setSuccess("");
}
function cancelEdit() {
 setForm(empty);
 setEditingId(null);
 setMessage("");
}
async function save(e) {
 e.preventDefault();
 setMessage("");
 setSuccess("");
 const editing = editingId !== null;
 const url = editing ? `/api/employees/${editingId}` : "/api/employees";
 const res = await send(url, editing ? "PUT" : "POST", form);
 const data = await res.json().catch(() => ({}));
 if (!res.ok) return setMessage(data.message || `Save failed (${res.status})`);
 setEmployees(editing
   ? employees.map((x) => (x.id === data.id ? data : x))
   : [...employees, data]);
 cancelEdit();
 setSuccess(editing ? "Employee updated" : "Employee added");
}
 async function remove(emp) {
   if (!window.confirm(`Remove ${emp.firstName} ${emp.lastName}?`)) return;
   const res = await send(`/api/employees/${emp.id}`, "DELETE");
   if (!res.ok) return setMessage(`Remove failed (${res.status})`);
   setEmployees(employees.filter((x) => x.id !== emp.id));
   if (editingId === emp.id) cancelEdit();
setMessage("");
setSuccess("Employee removed");
 }
 return (
<section style={{ marginTop: 24 }}>
<h2>{editingId === null ? "Add employee" : "Edit employee"}</h2>
<form onSubmit={save} style={{ display: "grid", gap: 8 }}>
       {Object.keys(empty).filter((k) => k !== "status").map((key) => (
<input
           key={key}
           placeholder={key}
           aria-label={key}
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
<button type="submit">{editingId === null ? "Add" : "Save"}</button>
{editingId !== null && <button type="button" onClick={cancelEdit}>Cancel</button>}
</form>
     {message && <p role="alert" style={{ color: "crimson" }}>{message}</p>}
     {success && <p role="status">{success}</p>}
<EmployeeList employees={employees} onRemove={remove} onEdit={startEdit} showStatusFilter/>
</section>
 );
}