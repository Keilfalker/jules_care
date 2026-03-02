import React from 'react';
import api from '../api';
const Reports = () => {
  const download = () => api.get('/reports/export', { responseType: 'blob' }).then(r => {
    const url = window.URL.createObjectURL(new Blob([r.data]));
    const link = document.createElement('a'); link.href = url; link.setAttribute('download', 'reporte.xlsx');
    document.body.appendChild(link); link.click();
  });
  return (<div><h1>Reportes</h1><button onClick={download}>Descargar Excel</button></div>);
};
export default Reports;
