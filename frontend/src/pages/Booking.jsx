import React, { useState } from 'react';
import api from '../api';

const Booking = () => {
  const [form, setForm] = useState({ identificationNumber: '', appointmentDate: '', reason: '' });
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/appointments', form);
      setMsg('Cita agendada con éxito');
      setForm({ identificationNumber: '', appointmentDate: '', reason: '' });
    } catch (err) {
      setMsg(err.response?.data?.error || 'Error al agendar');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', background: 'white', borderRadius: '8px' }}>
      <h2>Agendar Cita Médica</h2>
      {msg && <p style={{ color: msg.includes('éxito') ? 'green' : 'red' }}>{msg}</p>}
      <form onSubmit={submit}>
        <div style={{ marginBottom: '10px' }}>
          <label>ID / Cédula del Empleado</label>
          <input
            style={{ width: '100%', padding: '8px' }}
            value={form.identificationNumber}
            onChange={e => setForm({...form, identificationNumber: e.target.value})}
            required
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Fecha y Hora</label>
          <input
            type="datetime-local"
            style={{ width: '100%', padding: '8px' }}
            value={form.appointmentDate}
            onChange={e => setForm({...form, appointmentDate: e.target.value})}
            required
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Motivo</label>
          <textarea
            style={{ width: '100%', padding: '8px' }}
            value={form.reason}
            onChange={e => setForm({...form, reason: e.target.value})}
            required
          />
        </div>
        <button type="submit" style={{ width: '100%', padding: '10px', background: '#3498db', color: 'white', border: 'none' }}>
          Agendar Cita
        </button>
      </form>
    </div>
  );
};

export default Booking;
