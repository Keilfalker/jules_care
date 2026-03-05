import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Booking from './pages/Booking';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import EmployeeDetails from './pages/EmployeeDetails';
import Calendar from './pages/Calendar';
import Reports from './pages/Reports';
import './App.css';
const Private = ({ children }) => localStorage.getItem('token') ? children : <Navigate to="/login" />;
function App() {
  const [user, setUser] = React.useState(JSON.parse(localStorage.getItem('user')));
  const handleLogin = (userData) => setUser(userData);
  const handleLogout = () => { localStorage.clear(); setUser(null); window.location.href='/login'; };

  return (
    <Router>
      <div className="app">
        {user && (
          <nav className="sidebar">
            <h2>MedSys</h2>
            <ul>
              <li><Link to="/dashboard">Panel</Link></li>
              <li><Link to="/employees">Empleados</Link></li>
              <li><Link to="/calendar">Calendario</Link></li>
              <li><Link to="/reports">Reportes</Link></li>
              <li onClick={() => { localStorage.clear(); window.location.href='/login'; }}>Salir</li>
            </ul>
          </nav>
        )}
        <main className="content">
          <Routes>
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/dashboard" element={<Private><Dashboard /></Private>} />
            <Route path="/employees" element={<Private><Employees /></Private>} />
            <Route path="/employees/:id" element={<Private><EmployeeDetails /></Private>} />
            <Route path="/calendar" element={<Private><Calendar /></Private>} />
            <Route path="/reports" element={<Private><Reports /></Private>} />
            <Route path="/" element={<Navigate to="/dashboard" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
export default App;
