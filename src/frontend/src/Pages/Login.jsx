import {useState} from 'react';
import { login } from '../Services/API';
import './Login.css';
function Login(){
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const[role, setRole]= useState('employee');


    const handleLogin = async (e) => {
 e.preventDefault();
 try {
   await login(username, password);
   alert('Logged in');
 } catch (err) {
   alert(err.message);
 }
};


    return(

        <div className="login-container">
            <div className ="login-box">
                <h1>Employee Login System</h1>
                <p>Sign in to your account</p>

                <form onSubmit ={handleLogin}>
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
                    <select value ={role} onChange={(e) => setRole(e.target.value)}>
                        <option value ="employee">Employee</option>
                        <option value ="admin">Admin</option>
                    </select>
                    <button type = "submit"> Login </button>
                   </form> 
            </div>
        </div>

    );


}
export default Login;