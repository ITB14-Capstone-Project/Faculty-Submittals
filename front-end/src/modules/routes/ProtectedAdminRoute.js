import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedAdminRoute = ({ children }) => {
  const isAuthenticated = sessionStorage.getItem('authenticated');

  if (isAuthenticated) return children;
  
  return <Navigate to="/admin/login" />;
};

export default ProtectedAdminRoute;
