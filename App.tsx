import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
// Remove CSS import from here
import AdminDashboard from './admindashboard';

function App() {
  return (
    <Routes>
      <Route path="/admin/*" element={<AdminDashboard />} />
      <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
    </Routes>
  );
}

export default App;