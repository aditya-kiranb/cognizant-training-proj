import { useState } from 'react';
import Login from './Pages/Login.jsx';
import HomePage from './Pages/HomePage.jsx';
import './App.css';
function App() {
 const [loggedIn, setLoggedIn] = useState(false);
 return loggedIn
   ? <HomePage />
   : <Login onLogin={() => setLoggedIn(true)} />;
}
export default App;