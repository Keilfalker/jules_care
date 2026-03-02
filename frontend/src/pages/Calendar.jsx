import React, { useEffect, useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import api from '../api';
const Calendar = () => {
  const [events, setEvents] = useState([]);
  useEffect(() => {
    api.get('/appointments').then(r => setEvents(r.data.map(a => ({ title: a.employee?.firstName || 'Cita', start: a.appointmentDate })))).catch(console.error);
  }, []);
  return (<div><h1>Calendario</h1><FullCalendar plugins={[dayGridPlugin]} initialView="dayGridMonth" events={events} locale="es" /></div>);
};
export default Calendar;
