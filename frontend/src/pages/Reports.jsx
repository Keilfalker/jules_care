import React from 'react';
import api from '../api';
const Reports = () => {
  const download = () => api.get('/reports/export', { responseType: 'blob' }).then(r => {
    const url = window.URL.createObjectURL(new Blob([r.data]));
    const link = document.createElement('a'); link.href = url; link.setAttribute('download', 'reporte.xlsx');
    document.body.appendChild(link); link.click();
  });
  const downloadOcc = () => api.get('/reports/occupational/export', { responseType: 'blob' }).then(r => {
    const url = window.URL.createObjectURL(new Blob([r.data]));
    const link = document.createElement('a'); link.href = url; link.setAttribute('download', 'reporte_ocupacional.xlsx');
    document.body.appendChild(link); link.click();
  });
  return (
    <div>
      <h1>Reportes</h1>
      <div className="card">
        <h3>Consultas Asistenciales</h3>
        <button onClick={download}>Descargar Excel</button>
      </div>
      <div className="card">
        <h3>Historias Médicas Ocupacionales</h3>
        <button onClick={downloadOcc}>Descargar Excel</button>
      </div>
    </div>
  );
};
export default Reports;
