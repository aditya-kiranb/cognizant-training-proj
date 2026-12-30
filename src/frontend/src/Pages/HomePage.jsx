import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

 

import { logout } from "../Services/API";

import AdminEmployees from "./AdminEmployees.jsx";

import EmployeeList from "./EmployeeList.jsx";

import EmployeeSearch from "../components/EmployeeSearch.jsx";

 

 

// =====================================================

// FETCH DATA FROM BACKEND

// =====================================================

 

async function getJson(url) {

    const res = await fetch(url, {

        credentials: "include"

    });

 

    if (!res.ok) {

        const error = new Error(`Request failed (${res.status})`);

        error.status = res.status;

        throw error;

    }

 

    return res.json();

}

 

 

// =====================================================

// HOMEPAGE COMPONENT

// =====================================================

 

export default function HomePage() {

 

    const [user, setUser] = useState(null);

    const [employees, setEmployees] = useState([]);

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(true);

 

    const navigate = useNavigate();

 

 

    // =================================================

    // LOAD USER AND EMPLOYEE INFORMATION

    // =================================================

 

    useEffect(() => {

 

        async function load() {

 

            try {

 

                // Retrieve logged-in user

                const userData = await getJson("/api/auth/me");

 

                setUser(userData);

 

                // Retrieve employee records

                const data = await getJson("/api/employees");

 

                // Support array or Spring Page response

                setEmployees(

                    Array.isArray(data) ? data : data.content ?? []

                );

 

            } catch (e) {

 

                if (e.status === 401) {

 

                    sessionStorage.clear();

                    navigate("/", { replace: true });

 

                } else {

 

                    setError(e.message);

 

                }

 

            } finally {

 

                setLoading(false);

 

            }

        }

 

        load();

 

    }, [navigate]);

 

 

    // =================================================

    // LOGOUT

    // =================================================

 

    async function handleLogout() {

 

        try {

 

            const res = await logout();

 

            if (!res.ok) {

                return setError(`Logout failed (${res.status})`);

            }

 

            sessionStorage.clear();

 

            navigate("/", { replace: true });

 

        } catch (e) {

 console.error("logout error:", e);

            setError("Unable to log out. Please try again.");

 

        }

    }

 

 

    // =================================================

    // LOADING STATE

    // =================================================

 

    if (loading) {

        return (

            <div className="homepage-loading">

                Loading Employee Portal...

            </div>

        );

    }

 

 

    // =================================================

    // EMPLOYEE STATISTICS

    // =================================================

 

    const active = employees.filter(

        (e) => String(e.status).toUpperCase() === "ACTIVE"

    ).length;

 

    const inactive = employees.filter(

        (e) => String(e.status).toUpperCase() === "INACTIVE"

    ).length;

 

    const stats = [

        ["Total Employees", employees.length],

        ["Active Employees", active],

        ["Inactive Employees", inactive]

    ];

 

 

    // Normalize role if backend returns ROLE_ADMIN

    const userRole = (

        user?.role ||

        user?.authorities?.[0]?.authority ||

        ""

    ).replace("ROLE_", "");

 

    const isAdmin = userRole === "ADMIN";

 

 

    // =================================================

    // HOMEPAGE UI

    // =================================================

 

    return (

 

        <main className="homepage">

 

            {/* =========================================

                HEADER

            ========================================= */}

 

            <header className="portal-header">

 

                <h1>EMPLOYEE PORTAL</h1>

 

                <div className="header-actions">

 

                    <span className="portal-role">

                        {userRole}

                    </span>

 

                    <button

                        className="logout-button"

                        onClick={handleLogout}

                    >

                        Log out

                    </button>

 

                </div>

 

            </header>

 

 

            {/* =========================================

                WELCOME SECTION

            ========================================= */}

 

            <section className="welcome-section">

 

                <h1>

                    Welcome back, {user?.username || "User"}

                </h1>

 

                <p>

                    {isAdmin

                        ? "Manage your organization and employees."

                        : "Welcome to your employee portal."}

                </p>

 

            </section>

 

 

            {/* =========================================

                MAIN CONTENT

            ========================================= */}

 

            <div className="portal-content">

 

 

                {/* ERROR MESSAGE */}

 

                {error && (

                    <p className="homepage-error" role="alert">

                        {error}

                    </p>

                )}

 

 

                {/* =====================================

                    EMPLOYEE SEARCH

                    Shared by Admin and Employee

                ===================================== */}

 

                <section className="search-section">

 

                    <h2>Find an Employee</h2>

 

                    <EmployeeSearch employees={employees} />

 

                </section>

 

 

                {/* =====================================

                    EMPLOYEE STATISTICS

                ===================================== */}

 

                <section className="employee-statistics">

 

                    {stats.map(([label, value]) => (

 

                        <div className="stat-card" key={label}>

 

                            <h3>{label}</h3>

 

                            <p>{value}</p>

 

                        </div>

 

                    ))}

 

                </section>

 

 

                {/* =====================================

                    EMPLOYEE MANAGEMENT

                ===================================== */}

 

                <section className="management-section">

 

                    <div className="management-heading">

 

                        <h2>Employee Management</h2>

 

                    </div>

 

 

                    {/* ADMIN CONTENT */}

 

                    {isAdmin && !error && (

 

                        <AdminEmployees

                            employees={employees}

                            setEmployees={setEmployees}

                        />

 

                    )}

 

 

                    {/* EMPLOYEE CONTENT */}

 

                    {!isAdmin && !error && (

 

                        <EmployeeList

                            employees={employees}

                        />

 

                    )}

 

                </section>

 

 

            </div>

 

        </main>

 

    );

}