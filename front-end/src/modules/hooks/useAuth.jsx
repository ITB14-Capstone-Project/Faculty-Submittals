import { useState } from "react";
import axios from "axios";

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [userData, setUserData] = useState(null); // State to hold user data
  const [role, setRole] = useState("");

  const login = async (email, password, role) => {
    setIsLoading(true);

    try {
      // const res = await axios.post("http://127.0.0.1:8000/api/login", {
      //   email,
      //   password,
      // });

      const res = await fetch(`${import.meta.env.VITE_APP_BACKEND_URL}/api/login`, {
        method: "POST",
        headers:{
          "Content-Type" : "application/json",
          "Authorization" : `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ email, password })
      })

      const responseData = await res.json(); // Axios automatically parses JSON
      const userRole = responseData.data.role.split("_")[0]; // Extract the user role from response

      if (role === userRole) {
        setIsAuthenticated(true); // Set authentication state to true
        setRole(userRole); // Store the role
        setUserData(responseData); // Save user data from response
        setError(""); // Reset error
        localStorage.setItem("token", responseData.token);
        localStorage.setItem("userRole", responseData.data.role);
        localStorage.setItem("authenticated", responseData.data.id);
        return { success: true, correctRole: true }; // Indicate success and correct role
      } else {
        setIsAuthenticated(false);
        setUserData(null);
        setError(`This account does not exist in ${role} role.`)
        return { success: true, correctRole: false }; // Indicate failure due to role mismatch
      }
    } catch (error) {
      setError(error.response?.data?.message || error.message); // Set error message
      setIsAuthenticated(false); // Set authentication state to false
      setUserData(null); // Reset user data on error
      return { success: false }; // Return failure
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setIsAuthenticated(false); // Set authentication state to false
    setUserData(null); // Reset user data on logout
  };

  return { isAuthenticated, login, logout, error, userData, isLoading, role };
};
