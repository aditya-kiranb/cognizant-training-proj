import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, logout } from '../Services/API';
import './Login.css';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('employee');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await login(username, password);

      // The server decides the real role; the dropdown must match it.
      const actualRole = data.roles.includes('ROLE_ADMIN') ? 'admin' : 'employee';
      if (actualRole !== role) {
        await logout();
        setError(`These credentials are not for an ${role} account. Choose the correct account type.`);
        return;
      }

      sessionStorage.setItem('username', data.username);
      sessionStorage.setItem('role', actualRole);
      navigate(actualRole === 'admin' ? '/admin-profile' : '/employee-profile');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Employee Login System</h1>
        <p>Sign in to your account</p>

        <form onSubmit={handleLogin}>
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <label>Account Type</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="employee">Employee</option>
            <option value="admin">Admin</option>
          </select>
          {error && <div className="login-error" role="alert">{error}</div>}
          <button type="submit"> Login </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
