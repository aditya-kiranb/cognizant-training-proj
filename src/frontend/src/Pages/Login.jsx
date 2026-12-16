import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, logout } from '../Services/API';
import './Login.css';

// Ordered by priority: if a user holds several roles, the first match wins.
const ROLE_ROUTES = [
  { authority: 'ROLE_ADMIN', role: 'admin', path: '/admin-profile' },
  { authority: 'ROLE_EMPLOYEE', role: 'employee', path: '/employee-profile' },
];

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await login(username, password);

      // The server decides the role; route the user to the matching profile page.
      const match = ROLE_ROUTES.find((r) => data.roles.includes(r.authority));
      if (!match) {
        await logout();
        setError('Your account has no role that can access this application.');
        return;
      }

      sessionStorage.setItem('username', data.username);
      sessionStorage.setItem('role', match.role);
      navigate(match.path);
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
          {error && <div className="login-error" role="alert">{error}</div>}
          <button type="submit"> Login </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
