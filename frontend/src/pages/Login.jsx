import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();
  const handle = async (e) => {
    e.preventDefault();
    try {
      const r = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', r.data.token);
      localStorage.setItem('user', JSON.stringify(r.data.user));
      if (onLogin) onLogin(r.data.user);
      nav('/dashboard');
    } catch (e) { alert('Error'); }
  };
  return (
    <div className="login-container">
      <h2>Inicio de Sesión</h2>
      <form onSubmit={handle}>
        <input type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Contraseña" onChange={e => setPassword(e.target.value)} />
        <button type="submit">Entrar</button>
      </form>
    </div>
  );
};
export default Login;
