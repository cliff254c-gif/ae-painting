// src/components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();

  // Si no hay usuario logueado, redirigir al login
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Si hay usuario logueado, mostrar el contenido protegido
  return children;
};

export default ProtectedRoute;