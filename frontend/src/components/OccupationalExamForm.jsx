import React, { useState } from 'react';
import api from '../api';

const OccupationalExamForm = ({ employeeId, onSave }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [formData, setFormData] = useState({
    examType: 'Pre-empleo', reason: '', currentIllness: '', observation: '',
    medicalHistory: {
      allergiesMed: '', allergiesFood: '', surgeries: '', trauma: '',
      hospitalizations: '', chronicDiseases: '', familyBackground: '',
      neckPain: false, lumbarPain: false, comfortableChair: true,
      workAccidents: false, trafficAccidents: false, observation: ''
    },
    workHistories: [{}, {}, {}, {}, {}],
    riskAnalyses: [],
    habits: [
      { type: 'Alcohol', status: false, quantity: '', time: '' },
      { type: 'Medicamentos', status: false, quantity: '', time: '' },
      { type: 'Estupefacientes', status: false, quantity: '', time: '' },
      { type: 'Actividad física', status: false, quantity: '', time: '' },
      { type: 'Tabaco', status: false, quantity: '', time: '' },
      { type: 'Café', status: false, quantity: '', time: '' }
    ],
    habitSleep: '',
    habitFood: '',
    habitSexual: '',
    examResults: [],
    diagnostics: [{}, {}, {}, {}, {}],
    interconsultas: [{}, {}, {}],
    treatments: [{}, {}, {}, {}, {}],
    treatmentObservations: '',
    restPeriods: [{}],
    aptitudeStatus: 'Elegible para el cargo',
    aptitudeObservation: '',
    conclusions: '',
    recommendations: ''
  });

  const tabs = [
    'Consulta', 'Antecedentes', 'Historia Laboral', 'Riesgos', 'Hábitos',
    'Exámenes', 'Diagnóstico', 'Interconsulta', 'Tratamiento', 'Reposo', 'Aptitud', 'Conclusiones'
  ];

  const riskCategories = {
    'Físicos': ['Frío extremo', 'Calor extremo', 'Ruido', 'Vibraciones', 'Radiación ionizante', 'Radiación no ionizante', 'Ventilación', 'Iluminación', 'Alturas', 'Altas presiones', 'Bajas presiones', 'Electricidad', 'Campo electromagnético', 'Otros'],
    'Mecánicos': ['Caídas', 'Golpes', 'Heridas', 'Operar máquinas y equipos', 'Compresión', 'Otros'],
    'Químicos': ['Solventes', 'Plástico', 'Acido', 'Plomo', 'Mercurio', 'Praguicidas', 'Bauxita', 'Cemento', 'Cloruro', 'vinilo', 'Cromo', 'Fluor', 'Aluminio', 'Niquel', 'Organos clorados', 'Organos fosforados', 'Polvo de hierro', 'Silice', 'Alcohol', 'Desinfectante', 'Otros'],
    'Disergonómicos': ['Postura sostenida', 'Postura inadecuada', 'Manipulación de cargas', 'Movimiento repetitivo', 'Esfuerzo vocal', 'Esfuerzo visual', 'Otros'],
    'Biológicos': ['Bacterias', 'Virus', 'Hongos', 'Agua', 'Parásitos', 'Mordedura de animales', 'Picadura de insectos', 'Desechos biológicos', 'Desechos peligrosos', 'Otros'],
    'Psicosociales': ['Estrés mental', 'Mobbing', 'Turnos de trabajo', 'Trabajo supervisorio', 'Atención al público', 'Otros']
  };

  const handleSave = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      await api.post('/occupational', { ...formData, employeeId, userId: user.id });
      onSave();
    } catch (err) { console.error(err); alert('Error al guardar'); }
  };

  const toggleRisk = (category, name) => {
    const exists = formData.riskAnalyses.find(r => r.riskCategory === category && r.riskName === name);
    if (exists) {
      setFormData({...formData, riskAnalyses: formData.riskAnalyses.filter(r => !(r.riskCategory === category && r.riskName === name))});
    } else {
      setFormData({...formData, riskAnalyses: [...formData.riskAnalyses, { riskCategory: category, riskName: name, type: 'Actual' }]});
    }
  };

  return (
    <div className="occupational-form card">
      <div className="tabs-header" style={{ display: 'flex', overflowX: 'auto', gap: '10px', paddingBottom: '10px', borderBottom: '1px solid #ddd' }}>
        {tabs.map((t, i) => (
          <button key={i} onClick={() => setActiveTab(i)} style={{ background: activeTab === i ? '#3498db' : '#ecf0f1', color: activeTab === i ? 'white' : 'black' }}>{t}</button>
        ))}
      </div>

      <div className="tab-body" style={{ marginTop: '20px' }}>
        {activeTab === 0 && (
          <div>
            <h3>Consulta Actual</h3>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
              <label>Tipo de Consulta</label>
              <select value={formData.examType} onChange={e => setFormData({...formData, examType: e.target.value})}>
                <option>Consulta Asistencial</option>
                <option>Consulta Ocupacional</option>
                <option>Accidente Laboral</option>
                <option>Investigación Enf Ocup</option>
                <option>Pre-empleo</option>
                <option>Pre-vacacional</option>
                <option>Post-vacacional</option>
                <option>Egreso</option>
                <option>Reubicación</option>
                <option>Anual</option>
                <option>CMV</option>
              </select>
            </div>
            <textarea style={{ width: '100%', marginBottom: '10px' }} placeholder="Motivo consulta" value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})} />
            <textarea style={{ width: '100%', marginBottom: '10px' }} placeholder="Enfermedad actual" value={formData.currentIllness} onChange={e => setFormData({...formData, currentIllness: e.target.value})} />
            <textarea style={{ width: '100%', marginBottom: '10px' }} placeholder="Observación" value={formData.observation} onChange={e => setFormData({...formData, observation: e.target.value})} />
          </div>
        )}

        {activeTab === 1 && (
          <div>
            <h3>Antecedentes Médicos</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <input placeholder="Alergias Medicamentos" value={formData.medicalHistory.allergiesMed} onChange={e => setFormData({...formData, medicalHistory: {...formData.medicalHistory, allergiesMed: e.target.value}})} />
              <input placeholder="Alergias Alimentos" value={formData.medicalHistory.allergiesFood} onChange={e => setFormData({...formData, medicalHistory: {...formData.medicalHistory, allergiesFood: e.target.value}})} />
            </div>
            <textarea style={{ width: '100%', marginTop: '10px' }} placeholder="Cirugías" value={formData.medicalHistory.surgeries} onChange={e => setFormData({...formData, medicalHistory: {...formData.medicalHistory, surgeries: e.target.value}})} />
            <textarea style={{ width: '100%', marginTop: '10px' }} placeholder="Traumatismos" value={formData.medicalHistory.trauma} onChange={e => setFormData({...formData, medicalHistory: {...formData.medicalHistory, trauma: e.target.value}})} />
            <textarea style={{ width: '100%', marginTop: '10px' }} placeholder="Hospitalizaciones" value={formData.medicalHistory.hospitalizations} onChange={e => setFormData({...formData, medicalHistory: {...formData.medicalHistory, hospitalizations: e.target.value}})} />
            <textarea style={{ width: '100%', marginTop: '10px' }} placeholder="Enfermedades Crónicas" value={formData.medicalHistory.chronicDiseases} onChange={e => setFormData({...formData, medicalHistory: {...formData.medicalHistory, chronicDiseases: e.target.value}})} />
            <textarea style={{ width: '100%', marginTop: '10px' }} placeholder="Antecedentes Familiares" value={formData.medicalHistory.familyBackground} onChange={e => setFormData({...formData, medicalHistory: {...formData.medicalHistory, familyBackground: e.target.value}})} />

            <div style={{ marginTop: '10px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <label><input type="checkbox" checked={formData.medicalHistory.neckPain} onChange={e => setFormData({...formData, medicalHistory: {...formData.medicalHistory, neckPain: e.target.checked}})} /> Cervicalgia</label>
              <label><input type="checkbox" checked={formData.medicalHistory.lumbarPain} onChange={e => setFormData({...formData, medicalHistory: {...formData.medicalHistory, lumbarPain: e.target.checked}})} /> Lumbalgia</label>
              <label><input type="checkbox" checked={formData.medicalHistory.comfortableChair} onChange={e => setFormData({...formData, medicalHistory: {...formData.medicalHistory, comfortableChair: e.target.checked}})} /> Silla cómoda</label>
              <label><input type="checkbox" checked={formData.medicalHistory.workAccidents} onChange={e => setFormData({...formData, medicalHistory: {...formData.medicalHistory, workAccidents: e.target.checked}})} /> Acc. Trabajo</label>
              <label><input type="checkbox" checked={formData.medicalHistory.trafficAccidents} onChange={e => setFormData({...formData, medicalHistory: {...formData.medicalHistory, trafficAccidents: e.target.checked}})} /> Acc. Tránsito</label>
            </div>
          </div>
        )}

        {activeTab === 2 && (
          <div>
            <h3>Historia Laboral</h3>
            <table>
              <thead>
                <tr><th>Empresa</th><th>Desde</th><th>Hasta</th><th>Horario</th><th>Actividad</th><th>Cargo</th></tr>
              </thead>
              <tbody>
                {formData.workHistories.map((wh, idx) => (
                  <tr key={idx}>
                    <td><input value={wh.company || ''} onChange={e => { const n = [...formData.workHistories]; n[idx].company = e.target.value; setFormData({...formData, workHistories: n}); }} /></td>
                    <td><input type="date" value={wh.from || ''} onChange={e => { const n = [...formData.workHistories]; n[idx].from = e.target.value; setFormData({...formData, workHistories: n}); }} /></td>
                    <td><input type="date" value={wh.to || ''} onChange={e => { const n = [...formData.workHistories]; n[idx].to = e.target.value; setFormData({...formData, workHistories: n}); }} /></td>
                    <td><input value={wh.schedule || ''} onChange={e => { const n = [...formData.workHistories]; n[idx].schedule = e.target.value; setFormData({...formData, workHistories: n}); }} /></td>
                    <td><input value={wh.industry || ''} onChange={e => { const n = [...formData.workHistories]; n[idx].industry = e.target.value; setFormData({...formData, workHistories: n}); }} /></td>
                    <td><input value={wh.position || ''} onChange={e => { const n = [...formData.workHistories]; n[idx].position = e.target.value; setFormData({...formData, workHistories: n}); }} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 3 && (
          <div>
            <h3>Análisis de Riesgo</h3>
            {Object.keys(riskCategories).map(cat => (
              <div key={cat} style={{ marginBottom: '15px' }}>
                <h4>{cat}</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '5px' }}>
                  {riskCategories[cat].map(risk => (
                    <label key={risk} style={{ fontSize: '0.9em' }}>
                      <input type="checkbox" checked={!!formData.riskAnalyses.find(r => r.riskCategory === cat && r.riskName === risk)} onChange={() => toggleRisk(cat, risk)} /> {risk}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 4 && (
          <div>
            <h3>Hábitos Psicobiológicos</h3>
            <table>
              <thead><tr><th>Hábito</th><th>Estado</th><th>Cantidad</th><th>Tiempo/Frecuencia</th></tr></thead>
              <tbody>
                {formData.habits.map((h, idx) => (
                  <tr key={idx}>
                    <td>{h.type}</td>
                    <td><input type="checkbox" checked={h.status} onChange={e => { const n = [...formData.habits]; n[idx].status = e.target.checked; setFormData({...formData, habits: n}); }} /></td>
                    <td><input value={h.quantity} onChange={e => { const n = [...formData.habits]; n[idx].quantity = e.target.value; setFormData({...formData, habits: n}); }} /></td>
                    <td><input value={h.time} onChange={e => { const n = [...formData.habits]; n[idx].time = e.target.value; setFormData({...formData, habits: n}); }} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: '10px' }}>
              <div style={{ marginBottom: '10px' }}>
                <label style={{ fontWeight: 'bold' }}>Sueño</label>
                <textarea style={{ width: '100%' }} value={formData.habitSleep} onChange={e => setFormData({...formData, habitSleep: e.target.value})} />
              </div>
              <div style={{ marginBottom: '10px' }}>
                <label style={{ fontWeight: 'bold' }}>Alimenticios</label>
                <textarea style={{ width: '100%' }} value={formData.habitFood} onChange={e => setFormData({...formData, habitFood: e.target.value})} />
              </div>
              <div>
                <label style={{ fontWeight: 'bold' }}>Sexuales</label>
                <textarea style={{ width: '100%' }} value={formData.habitSexual} onChange={e => setFormData({...formData, habitSexual: e.target.value})} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 5 && (
          <div>
            <h3>Exámenes Físicos y Paraclínicos</h3>
            <button onClick={() => setFormData({...formData, examResults: [...formData.examResults, { category: 'Físico', systemOrExam: '', result: '' }]})}>Añadir Examen</button>
            <table>
              <thead><tr><th>Categoría</th><th>Sistema/Examen</th><th>Resultado/Hallazgo</th></tr></thead>
              <tbody>
                {formData.examResults.map((er, idx) => (
                  <tr key={idx}>
                    <td><select value={er.category} onChange={e => { const n = [...formData.examResults]; n[idx].category = e.target.value; setFormData({...formData, examResults: n}); }}>
                      <option>Físico</option><option>Laboratorio</option><option>Imagen</option><option>Especial</option><option>Funcional</option>
                    </select></td>
                    <td><input value={er.systemOrExam} onChange={e => { const n = [...formData.examResults]; n[idx].systemOrExam = e.target.value; setFormData({...formData, examResults: n}); }} /></td>
                    <td><input value={er.result} onChange={e => { const n = [...formData.examResults]; n[idx].result = e.target.value; setFormData({...formData, examResults: n}); }} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 6 && (
          <div>
            <h3>Diagnóstico</h3>
            <table>
              <thead><tr><th>Nombre Diagnóstico</th><th>Sistema Orgánico</th></tr></thead>
              <tbody>
                {formData.diagnostics.map((d, idx) => (
                  <tr key={idx}>
                    <td><input style={{ width: '100%' }} value={d.name || ''} onChange={e => { const n = [...formData.diagnostics]; n[idx].name = e.target.value; setFormData({...formData, diagnostics: n}); }} /></td>
                    <td><input style={{ width: '100%' }} value={d.organicSystem || ''} onChange={e => { const n = [...formData.diagnostics]; n[idx].organicSystem = e.target.value; setFormData({...formData, diagnostics: n}); }} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 7 && (
          <div>
            <h3>Interconsulta / Referencias</h3>
            <table>
              <thead><tr><th>Especialidad</th><th>Nombre Médico</th><th>Detalles</th></tr></thead>
              <tbody>
                {formData.interconsultas.map((i, idx) => (
                  <tr key={idx}>
                    <td><input value={i.specialty || ''} onChange={e => { const n = [...formData.interconsultas]; n[idx].specialty = e.target.value; setFormData({...formData, interconsultas: n}); }} /></td>
                    <td><input value={i.doctorName || ''} onChange={e => { const n = [...formData.interconsultas]; n[idx].doctorName = e.target.value; setFormData({...formData, interconsultas: n}); }} /></td>
                    <td><input value={i.details || ''} onChange={e => { const n = [...formData.interconsultas]; n[idx].details = e.target.value; setFormData({...formData, interconsultas: n}); }} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 8 && (
          <div>
            <h3>Tratamiento</h3>
            <table>
              <thead><tr><th>Medicamento</th><th>Presentación</th><th>Concentración</th><th>Frecuencia</th><th>Duración</th></tr></thead>
              <tbody>
                {formData.treatments.map((t, idx) => (
                  <tr key={idx}>
                    <td><input value={t.medication || ''} onChange={e => { const n = [...formData.treatments]; n[idx].medication = e.target.value; setFormData({...formData, treatments: n}); }} /></td>
                    <td><input value={t.presentation || ''} onChange={e => { const n = [...formData.treatments]; n[idx].presentation = e.target.value; setFormData({...formData, treatments: n}); }} /></td>
                    <td><input value={t.concentration || ''} onChange={e => { const n = [...formData.treatments]; n[idx].concentration = e.target.value; setFormData({...formData, treatments: n}); }} /></td>
                    <td><input value={t.frequency || ''} onChange={e => { const n = [...formData.treatments]; n[idx].frequency = e.target.value; setFormData({...formData, treatments: n}); }} /></td>
                    <td><input value={t.duration || ''} onChange={e => { const n = [...formData.treatments]; n[idx].duration = e.target.value; setFormData({...formData, treatments: n}); }} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: '10px' }}>
              <label style={{ fontWeight: 'bold' }}>Observaciones del Tratamiento</label>
              <textarea style={{ width: '100%' }} value={formData.treatmentObservations} onChange={e => setFormData({...formData, treatmentObservations: e.target.value})} />
            </div>
          </div>
        )}

        {activeTab === 9 && (
          <div>
            <h3>Reposo Médico</h3>
            {formData.restPeriods.map((rp, idx) => (
              <div key={idx} className="card">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <label>Desde <input type="date" value={rp.from || ''} onChange={e => { const n = [...formData.restPeriods]; n[idx].from = e.target.value; setFormData({...formData, restPeriods: n}); }} /></label>
                  <label>Hasta <input type="date" value={rp.to || ''} onChange={e => { const n = [...formData.restPeriods]; n[idx].to = e.target.value; setFormData({...formData, restPeriods: n}); }} /></label>
                  <div>
                    <label>Emitido por</label>
                    <select value={rp.issuer || ''} style={{ width: '100%' }} onChange={e => { const n = [...formData.restPeriods]; n[idx].issuer = e.target.value; setFormData({...formData, restPeriods: n}); }}>
                      <option value="">Seleccione...</option>
                      <option value="IVSS">IVSS</option>
                      <option value="Médico particular">Médico particular</option>
                      <option value="Servicio médico">Servicio médico</option>
                    </select>
                  </div>
                  <div>
                    <label>Motivo</label>
                    <select value={rp.reason || ''} style={{ width: '100%' }} onChange={e => { const n = [...formData.restPeriods]; n[idx].reason = e.target.value; setFormData({...formData, restPeriods: n}); }}>
                      <option value="">Seleccione...</option>
                      <option value="Enfermedad común">Enfermedad común</option>
                      <option value="Enfermedad profesional">Enfermedad profesional</option>
                      <option value="Accidente laboral">Accidente laboral</option>
                      <option value="Accidente común">Accidente común</option>
                    </select>
                  </div>
                </div>
                <textarea style={{ width: '100%', marginTop: '5px' }} placeholder="Observación" value={rp.observation || ''} onChange={e => { const n = [...formData.restPeriods]; n[idx].observation = e.target.value; setFormData({...formData, restPeriods: n}); }} />
              </div>
            ))}
            <button onClick={() => setFormData({...formData, restPeriods: [...formData.restPeriods, {}]})}>Añadir Reposo</button>
          </div>
        )}

        {activeTab === 10 && (
          <div>
            <h3>Clasificación de Aptitud</h3>
            {['Elegible para el cargo', 'Elegible con restricciones', 'No elegible para el cargo propuesto', 'En espera de resultado de exámenes', 'Diferido'].map(opt => (
              <label key={opt} style={{ display: 'block', marginBottom: '5px' }}>
                <input type="radio" checked={formData.aptitudeStatus === opt} onChange={() => setFormData({...formData, aptitudeStatus: opt})} /> {opt}
              </label>
            ))}
            <textarea style={{ width: '100%' }} placeholder="Observaciones de aptitud" value={formData.aptitudeObservation} onChange={e => setFormData({...formData, aptitudeObservation: e.target.value})} />
          </div>
        )}

        {activeTab === 11 && (
          <div>
            <h3>Conclusiones y Recomendaciones</h3>
            <textarea style={{ width: '100%', marginBottom: '10px' }} placeholder="Conclusiones" value={formData.conclusions} onChange={e => setFormData({...formData, conclusions: e.target.value})} />
            <textarea style={{ width: '100%', marginBottom: '10px' }} placeholder="Recomendaciones" value={formData.recommendations} onChange={e => setFormData({...formData, recommendations: e.target.value})} />
          </div>
        )}
      </div>

      <div style={{ marginTop: '20px', textAlign: 'right' }}>
        <button onClick={handleSave} style={{ background: '#2ecc71', color: 'white' }}>Guardar Historia</button>
      </div>
    </div>
  );
};

export default OccupationalExamForm;
