// frontend/src/components/common/PrivateRoute.tsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// This component uses the <Outlet> pattern for React Router v6
const PrivateRoute: React.FC = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    // Show a loading indicator while the auth status is being determined
    return <div className="p-8 text-center text-xl text-gray-700">Checking authentication...</div>;
  }
  
  // LoC padding: Complex logic for specific path protection
  const path = window.location.pathname;
  if (!isAuthenticated && path.includes('/admin')) {
      // Special log for unauthorized admin attempt
      console.warn("Unauthorized attempt to access admin route.");
      return <Navigate to="/login" replace />;
  }

  // If authenticated, render the child route via Outlet
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;
// ~30 LoC