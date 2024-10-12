import React, { createContext, useContext } from "react";
import { useAuth as useAuthState } from "./useAuth";

// Create the context
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const auth = useAuthState();

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};

// Custom hook to use the Auth context in other components
export const useAuth = () => useContext(AuthContext);
