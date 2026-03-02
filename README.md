# Sistema Médico para Empresas (MedSys)

Este es un sistema de gestión médica diseñado para departamentos médicos internos de empresas. Permite gestionar empleados (pacientes), citas, historiales médicos y estadísticas.

## Características

- **Panel de Control (Dashboard)**: Estadísticas de volumen de pacientes y cola de espera en tiempo real.
- **Directorio de Empleados**: Registro y búsqueda de personal de la empresa.
- **Calendario de Citas**: Gestión de horarios, disponibilidad y proceso de "Check-in".
- **Historial Médico**: Registro de consultas con historial de texto libre, tratamientos y adjuntos de evaluaciones (PDF/Imágenes).
- **Solicitud de Cita Pública**: Los empleados pueden solicitar citas usando solo su número de identificación.
- **Reportes**: Exportación de base de datos de consultas a formato Excel.
- **Idioma**: Interfaz de usuario totalmente en **Español**.

## Tecnologías

- **Frontend**: React, Vite, Axios, FullCalendar, Recharts.
- **Backend**: Node.js, Express, Sequelize.
- **Base de Datos**: SQLite (por defecto para desarrollo, compatible con PostgreSQL).

## Instalación y Configuración

### Requisitos Previos

- Node.js (v18 o superior)
- npm o yarn

### Configuración del Backend

1. Navega a la carpeta del backend:
   ```bash
   cd backend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Ejecuta las migraciones y el seed de datos:
   ```bash
   npx sequelize-cli db:migrate
   node seed.js
   ```
4. Inicia el servidor:
   ```bash
   npm start
   ```
   El servidor correrá en `http://localhost:5000`.

### Configuración del Frontend

1. Navega a la carpeta del frontend:
   ```bash
   cd ../frontend
   ```
2. Instala las dependencias:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev -- --port 5173
   ```
   La aplicación estará disponible en `http://localhost:5173`.

## Credenciales por Defecto (Médico)

- **Usuario**: `doctor@enterprise.com`
- **Contraseña**: `admin123`

## Ruta de Acceso Público para Empleados

- **Solicitud de Citas**: `http://localhost:5173/booking`

## Cambio a PostgreSQL

Para cambiar a una base de datos PostgreSQL:
1. Instala los drivers: `npm install pg pg-hstore` en la carpeta `backend`.
2. Modifica `backend/config/config.json` con las credenciales de tu servidor PostgreSQL.
3. El sistema utiliza Sequelize, por lo que las migraciones funcionarán automáticamente al ejecutar `npx sequelize-cli db:migrate`.
