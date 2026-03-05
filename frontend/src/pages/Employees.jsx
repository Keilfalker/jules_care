import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
const Employees = () => {
  const [list, setList] = useState([]);
  const navigate = useNavigate();
  const [form, setForm] = useState({ firstName: '', lastName: '', identificationNumber: '', department: '' });
  useEffect(() => { api.get('/employees').then(r => setList(r.data)); }, []);
  const save = (e) => {
    e.preventDefault();
    api.post('/employees', form).then(r => { setList([...list, r.data]); setForm({ firstName: '', lastName: '', identificationNumber: '', department: '' }); });
  };
  return (
    <div>
      <h1>Empleados</h1>
      <form onSubmit={save} className="card">
        <input placeholder="Nombre" value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} />
        <input placeholder="Apellido" value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} />
        <input placeholder="ID" value={form.identificationNumber} onChange={e => setForm({...form, identificationNumber: e.target.value})} />
        <input placeholder="Depto" value={form.department} onChange={e => setForm({...form, department: e.target.value})} />
        <button type="submit">Guardar</button>
      </form>
      <table>
        <thead><tr><th>Nombre</th><th>ID</th></tr></thead>
        <tbody>{list.map(e => (
          <tr key={e.id} onClick={() => navigate(`/employees/${e.id}`)} style={{ cursor: 'pointer' }}>
            <td>{e.firstName} {e.lastName}</td>
            <td>{e.identificationNumber}</td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
};
export default Employees;
