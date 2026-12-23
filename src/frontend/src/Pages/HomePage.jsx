import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../Services/API";
import AdminEmployees from "./AdminEmployees.jsx";
import EmployeeList from "./EmployeeList.jsx";
import EmployeeSearch from "../components/EmployeeSearch.jsx";
async function getJson(url) {
  const res = await fetch(url, { credentials: "include" });
  if (!res.ok) {
    const error = new Error(`Request failed (${res.status})`);
    error.status = res.status;
    throw error;
  }
  return res.json();
}

export default function HomePage() {
  const [user, setUser] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      try {
        setUser(await getJson("/api/auth/me"));
        const data = await getJson("/api/employees");
        // Works for a plain array or a Spring Page response
        setEmployees(Array.isArray(data) ? data : data.content ?? []);
      } catch (e) {
        if (e.status === 401) {
          sessionStorage.clear();
          navigate("/");
        } else setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [navigate]);

  async function handleLogout() {
    const res = await logout();
    if (!res.ok) return setError(`Logout failed (${res.status})`);
    sessionStorage.clear();
    navigate("/");
  }

  if (loading) return <p>Loading...</p>;

  const active = employees.filter(
    (e) => String(e.status).toUpperCase() === "ACTIVE"
  ).length;

  const stats = [
    ["Total employees", employees.length],
    ["Active", active],
    ["Inactive", employees.length - active],
  ];

  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: 24 }}>
      <header
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
      >
        <h1 style={{ fontSize: 36, lineHeight: 1.2 }}>Employee Management System</h1>
        <button onClick={handleLogout}>Log out</button>
      </header>

      {user && <p>Welcome, {user.username}</p>}
      {error && <p role="alert" style={{ color: "crimson" }}>{error}</p>}

      {!error && (
        <section style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {stats.map(([label, value]) => (
            <div
              key={label}
              style={{ border: "1px solid #ccc", borderRadius: 8, padding: 16, flex: 1 }}
            >
              <div style={{ fontSize: 32, fontWeight: 700 }}>{value}</div>
              <div>{label}</div>
            </div>
          ))}
        </section>
      )}

      {!error && <EmployeeSearch employees={employees} />}
      {user?.role === "ADMIN" ? (
        <AdminEmployees employees={employees} setEmployees={setEmployees} />
      ) : (
        !error && <EmployeeList employees={employees} />
      )}
    </main>
  );
}
