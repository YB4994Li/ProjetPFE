import React from 'react';
import { Navigate } from 'react-router-dom';

// allowedRoles contiene los roles que tienen permiso para entrar.
const PrivateRoute = ({ children, allowedRoles }) => {
  const userString = localStorage.getItem('user');
  const currentUser = userString ? JSON.parse(userString) : null;

  // 1. Si no está conectado, enviarlo al login.
  if (!currentUser || !currentUser.token) {
    return <Navigate to="/login" replace />;
  }

  // 2. Si está conectado pero su rol no está permitido, enviarlo a su espacio.
  const userRole = currentUser.user.role;
  
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    // Redirección según el rol del usuario.
    if (userRole === 'directeur') {
      return <Navigate to="/directeur-dashboard" replace />;
    } else if (userRole === 'formateur') {
      return <Navigate to="/formateur-dashboard" replace />;
    } else {
      return <Navigate to="/student-dashboard" replace />;
    }
  }

  // 3. Si está conectado y tiene permiso, mostrar la página.
  return children;
};

export default PrivateRoute;
