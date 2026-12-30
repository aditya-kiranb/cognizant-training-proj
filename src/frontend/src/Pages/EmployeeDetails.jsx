import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./EmployeeDetails.css";
export default function EmployeeDetails() {
 const { id } = useParams();
 const navigate = useNavigate();
 const [emp, setEmp] = useState(null);
 const [error, setError] = useState("");
 useEffect(() => {
   fetch(`/api/employees/${id}`)
     .then((res) => {
       if (!res.ok) throw new Error("Could not load employee.");
       return res.json();
     })
     .then(setEmp)
     .catch((err) => setError(err.message));
 }, [id]);
 const back = <button onClick={() => navigate("/home")}>Back</button>;
 if (error) return <div className="details-page">{back}<p>{error}</p></div>;
 if (!emp) return <div className="details-page"><p>Loading...</p></div>;
 const initials = `${emp.firstName?.[0] ?? ""}${emp.lastName?.[0] ?? ""}`.toUpperCase();
 const fields = [
   ["Employee ID", emp.id],
   ["Email", emp.email],
   ["Mobile", emp.mobile || "Not provided"],
   ["Department", emp.department],
   ["Date of joining", new Date(`${emp.dateOfJoining}T00:00:00`).toLocaleDateString("en-US", { dateStyle: "medium" })],
   ...(emp.salary != null ? [["Salary", Number(emp.salary).toLocaleString("en-US", { style: "currency", currency: "USD" })]] : []),
 ];
 return (
<div className="details-page">
     {back}
<div className="details-card">
<div className="details-avatar">{initials}</div>
<h2>{emp.firstName} {emp.lastName}</h2>
<p className="details-title">{emp.designation}</p>
<span className={`details-badge ${String(emp.status).toLowerCase()}`}>{emp.status}</span>
<dl className="details-grid">
         {fields.map(([label, value]) => (
<div key={label}>
<dt>{label}</dt>
<dd>{value}</dd>
</div>
         ))}
</dl>
</div>
</div>
 );
}