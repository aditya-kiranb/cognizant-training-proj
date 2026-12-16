import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './Pages/Login.jsx';
import EmployeeProfile from './Pages/EmployeeProfile.jsx';
import AdminProfile from './Pages/AdminProfile.jsx';
import './App.css';

// UI-only guard. The backend still enforces real access control.
function RequireRole({ role, children }) {
  return sessionStorage.getItem('role') === role ? children : <Navigate to="/" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/employee-profile"
        element={<RequireRole role="employee"><EmployeeProfile /></RequireRole>}
      />
      <Route
        path="/admin-profile"
        element={<RequireRole role="admin"><AdminProfile /></RequireRole>}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
