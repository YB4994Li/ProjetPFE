import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DirecteurDashboard from './pages/DirecteurDashboard';
// Páginas
import Login from './pages/login'; 
import StudentDashboard from './pages/StudentDashboard';
import FormateurDashboard from './pages/FormateurDashboard';

// Ruta privada
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Páginas públicas */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />

          {/* ========================================== */}
          {/* PÁGINAS PROTEGIDAS                         */}
          {/* ========================================== */}

          {/* 1. Espacio del estudiante */}
          <Route 
            path="/student-dashboard" 
            element={
              <PrivateRoute allowedRoles={['student']}>
                <StudentDashboard />
              </PrivateRoute>
            } 
          />

          {/* 2. Espacio del formador */}
          <Route 
            path="/formateur-dashboard" 
            element={
              <PrivateRoute allowedRoles={['formateur']}>
                <FormateurDashboard />
              </PrivateRoute>
            } 
          />

          {/* 3. Espacio del director */}
          <Route 
            path="/directeur-dashboard" 
            element={
              <PrivateRoute allowedRoles={['directeur']}>
                <DirecteurDashboard />
              </PrivateRoute>
            } 
          />

        </Routes>
      </div>
    </Router>
  );
}

export default App;
