import React, { useEffect, useState } from 'react';
import api from '../api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
const Dashboard = () => {
  const [stats, setStats] = useState({ dailyVolume: 0, monthlyVolume: 0 });
  useEffect(() => {
    api.get('/reports/stats').then(r => setStats(r.data)).catch(console.error);
  }, []);
  const data = [{ name: 'Hoy', v: stats.dailyVolume }, { name: 'Mes', v: stats.monthlyVolume }];
  return (
    <div>
      <h1>Panel de Control</h1>
      <div className="stats-cards">
        <div className="card"><h3>Hoy</h3><p>{stats.dailyVolume}</p></div>
        <div className="card"><h3>Mes</h3><p>{stats.monthlyVolume}</p></div>
      </div>
      <div style={{ height: 300 }}>
        <ResponsiveContainer><BarChart data={data}><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="v" fill="#8884d8" /></BarChart></ResponsiveContainer>
      </div>
    </div>
  );
};
export default Dashboard;
