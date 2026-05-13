import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children, user, userType, requiredType }) => {
  if (!user || !userType) {
    return <Navigate to="/" replace />;
  }

  if (requiredType && userType !== requiredType) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PrivateRoute;