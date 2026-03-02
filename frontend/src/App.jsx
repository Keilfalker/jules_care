import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Calendar from './pages/Calendar';
import Reports from './pages/Reports';
import './App.css';
const Private = ({ children }) => localStorage.getItem('token') ? children : <Navigate to="/login" />;
function App() {
  return (
    <Router>
      <div className="app">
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
        <main className="content">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Private><Dashboard /></Private>} />
            <Route path="/employees" element={<Private><Employees /></Private>} />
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
