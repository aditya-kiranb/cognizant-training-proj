import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

export default function EmployeeDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [employee, setEmployee] = useState(null);

  const [error, setError] = useState("");

  useEffect(() => {


    fetch(`/api/employees/${id}`, { credentials: "include" })

      .then(async (res) => {

        const data = await res.json().catch(() => ({}));

        if (!res.ok) throw new Error(data.message || `Load failed (${res.status})`);

        setEmployee(data);

      })

      .catch((e) => setError(e.message));

  }, [id]);

  return (
<div style={{ padding: 24 }}>
<button onClick={() => navigate("/home")}>Back</button>
<h2>Employee Details</h2>

      {error && <p>{error}</p>}

      {!error && !employee && <p>Loading...</p>}

      {employee &&

        Object.entries(employee).map(([key, value]) => (
<p key={key}>
<strong>{key.replace(/([A-Z])/g, " $1").toUpperCase()}:</strong>{" "}

            {value ?? "-"}
</p>

        ))}
</div>

  );

}
