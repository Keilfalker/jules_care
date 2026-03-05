import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import OccupationalExamForm from '../components/OccupationalExamForm';

const EmployeeDetails = () => {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [records, setRecords] = useState([]);
  const [exams, setExams] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showRecordForm, setShowRecordForm] = useState(false);
  const [recordData, setRecordData] = useState({ medicalHistory: '', treatment: '' });
  const [files, setFiles] = useState([]);

  useEffect(() => {
    api.get(`/employees/${id}`).then(r => setEmployee(r.data));
    fetchExams();
    fetchRecords();
  }, [id]);

  const fetchExams = () => {
    api.get(`/occupational/employee/${id}`).then(r => setExams(r.data));
  };

  const fetchRecords = () => {
    api.get(`/records/history/${id}`).then(r => setRecords(r.data));
  };

  const saveRecord = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('employeeId', id);
    formData.append('medicalHistory', recordData.medicalHistory);
    formData.append('treatment', recordData.treatment);
    files.forEach(f => formData.append('attachments', f));
    await api.post('/records', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    setShowRecordForm(false);
    fetchRecords();
  };

  if (!employee) return <div>Cargando...</div>;

  return (
    <div>
      <h1>Expediente de {employee.firstName} {employee.lastName}</h1>
      <div className="card">
        <p><strong>Cédula:</strong> {employee.identificationNumber}</p>
        <p><strong>Departamento:</strong> {employee.department}</p>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => { setShowForm(!showForm); setShowRecordForm(false); }}>
            {showForm ? 'Cerrar' : 'Nueva Historia Médica Ocupacional'}
          </button>
          <button onClick={() => { setShowRecordForm(!showRecordForm); setShowForm(false); }}>
            {showRecordForm ? 'Cerrar' : 'Nueva Consulta Médica'}
          </button>
        </div>
      </div>

      {showForm && (
        <OccupationalExamForm
          employeeId={id}
          onSave={() => { setShowForm(false); fetchExams(); }}
        />
      )}

      {showRecordForm && (
        <div className="card">
          <h3>Nueva Consulta Médica</h3>
          <form onSubmit={saveRecord}>
            <textarea placeholder="Motivo/Historia" required onChange={e => setRecordData({...recordData, medicalHistory: e.target.value})} />
            <textarea placeholder="Tratamiento" required onChange={e => setRecordData({...recordData, treatment: e.target.value})} />
            <input type="file" multiple onChange={e => setFiles(Array.from(e.target.files))} />
            <button type="submit">Guardar Consulta</button>
          </form>
        </div>
      )}

      <h2>Consultas Médicas</h2>
      {records.map(r => (
        <div key={r.id} className="card">
          <h4>Consulta - {new Date(r.visitDate).toLocaleDateString()}</h4>
          <p><strong>Historia:</strong> {r.medicalHistory}</p>
          <p><strong>Tratamiento:</strong> {r.treatment}</p>
          {r.attachments?.map(a => (
            <a key={a.id} href={`http://localhost:5000/${a.filePath}`} target="_blank" rel="noreferrer" style={{ display: 'block' }}>📎 {a.fileName}</a>
          ))}
        </div>
      ))}

      <h2>Historias Médicas Ocupacionales</h2>
      {exams.map(exam => (
        <div key={exam.id} className="card">
          <h4>{exam.examType} - {new Date(exam.date).toLocaleDateString()}</h4>
          <p><strong>Aptitud:</strong> {exam.aptitudeStatus}</p>
          <p><strong>Conclusiones:</strong> {exam.conclusions}</p>
        </div>
      ))}
    </div>
  );
};

export default EmployeeDetails;
