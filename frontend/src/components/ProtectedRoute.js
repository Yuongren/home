import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated } from '../features/auth/authSlice';
import LoadingSpinner from './LoadingSpinner';

function ProtectedRoute({ children }) {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    // Check authentication status
    const token = localStorage.getItem('token');
    if (token) {
      // Optional: Validate token with backend
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;