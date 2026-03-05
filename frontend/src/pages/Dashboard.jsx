import React, { useEffect, useState } from 'react';
import api from '../api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
const Dashboard = () => {
  const [stats, setStats] = useState({ dailyVolume: 0, monthlyVolume: 0 });
  const [queue, setQueue] = useState([]);

  useEffect(() => {
    api.get('/reports/stats').then(r => setStats(r.data)).catch(console.error);
    fetchQueue();
  }, []);

  const fetchQueue = () => {
    api.get('/appointments').then(r => {
      const today = new Date().toISOString().split('T')[0];
      setQueue(r.data.filter(a => a.appointmentDate.startsWith(today)));
    });
  };

  const handleCheckIn = (id) => {
    api.put(`/appointments/${id}/check-in`).then(fetchQueue);
  };
  const data = [{ name: 'Hoy', v: stats.dailyVolume }, { name: 'Mes', v: stats.monthlyVolume }];
  return (
    <div>
      <h1>Panel de Control</h1>
      <div className="stats-cards">
        <div className="card"><h3>Hoy</h3><p>{stats.dailyVolume}</p></div>
        <div className="card"><h3>Mes</h3><p>{stats.monthlyVolume}</p></div>
      </div>
      <div style={{ height: 300, marginBottom: '20px' }}>
        <ResponsiveContainer><BarChart data={data}><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="v" fill="#8884d8" /></BarChart></ResponsiveContainer>
      </div>

      <h2>Cola de Espera (Hoy)</h2>
      <div className="card">
        <table>
          <thead><tr><th>Paciente</th><th>Hora</th><th>Motivo</th><th>Estado</th><th>Acción</th></tr></thead>
          <tbody>
            {queue.map(a => (
              <tr key={a.id}>
                <td>{a.employee?.firstName} {a.employee?.lastName}</td>
                <td>{new Date(a.appointmentDate).toLocaleTimeString()}</td>
                <td>{a.reason}</td>
                <td>{a.status === 'checked-in' ? 'Llegó' : 'Pendiente'}</td>
                <td>
                  {a.status !== 'checked-in' && <button onClick={() => handleCheckIn(a.id)}>Check-in</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default Dashboard;
