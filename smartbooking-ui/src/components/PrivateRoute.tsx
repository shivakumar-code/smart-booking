import React from 'react';
import { Navigate } from 'react-router-dom';

type Props = { children: React.ReactElement };

const PrivateRoute: React.FC<Props> = ({ children }) => {
  const isAuthenticated = !!localStorage.getItem('user');
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
};

export default PrivateRoute;