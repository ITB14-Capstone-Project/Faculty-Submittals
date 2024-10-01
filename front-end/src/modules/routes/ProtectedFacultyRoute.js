import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/AuthProvider";

const ProtectedFacultyRoute = ({ children }) => {
  const isAuthenticated = sessionStorage.getItem('authenticated');

  if (isAuthenticated) return children;
  
  return <Navigate to="/faculty/login" />;
};

export default ProtectedFacultyRoute;
