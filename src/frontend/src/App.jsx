import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './Pages/Login.jsx';
import HomePage from './Pages/HomePage.jsx';
import EmployeeDetails from './Pages/EmployeeDetails.jsx';
import './App.css';

// UI-only guard. The backend still enforces real access control.
function RequireLogin({ children }) {
  return sessionStorage.getItem('role') ? children : <Navigate to="/" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<RequireLogin><HomePage /></RequireLogin>} />
      <Route path="/employee/:id" element={<RequireLogin><EmployeeDetails /></RequireLogin>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
