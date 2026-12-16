import { useNavigate } from 'react-router-dom';
import { logout } from '../Services/API';
import './Login.css';

function EmployeeProfile() {
  const navigate = useNavigate();
  const username = sessionStorage.getItem('username');

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      sessionStorage.clear();
      navigate('/');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Employee Profile</h1>
        <p>Welcome, {username}</p>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default EmployeeProfile;
