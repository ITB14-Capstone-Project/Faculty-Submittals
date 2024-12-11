import { useState } from "react";

import axios from "axios";

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [userData, setUserData] = useState(null); 
  const [role, setRole] = useState("");


  const login = async (email, password, role) => {
    setIsLoading(true);
  
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/login`,
        { email, password },
        {
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );

      const responseData = response.data; 
      const userRole = responseData.data.role.split("_")[0] ?? null;

      if (localStorage.getItem('token')) {
         window.location.href = responseData.data.role === 'faculty_member' ? '/faculty/dashboard' : '/admin/dashboard'
        return { success: false, correctRole: false };
      } else {

        if (role === userRole) {
          setIsAuthenticated(true);
          setRole(userRole);
          setUserData(responseData);
          setError("");
          localStorage.setItem("token", responseData.token);
          return { success: true, correctRole: true };
        } else {
          setIsAuthenticated(false);
          setUserData(null);
          setError(`This account does not exist in ${role} role.`);
          return { success: true, correctRole: false };
        }

      }

     
  
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 401:
            setError(err.response.data.message);
            break;
          case 500:
            setError(`Internal Server Error. Please try again later. ${err.response.data.error}`);
            break;
          default:
            setError("An unexpected error occurred.");
        }
      } else {
        // Network or other unknown error
        setError("Network error. Please check your connection.");
      }

      setIsAuthenticated(false);
      setUserData(null);
      return { success: false }; // Return failure
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setIsAuthenticated(false); // Set authentication state to false
    setUserData(null); 
  };

  return { isAuthenticated, login, logout, error, userData, isLoading, role };
};
