import { useEffect, useState } from "react";
import axios from "axios";

export const useCurrentUser = () => {
  const [currentUser, setCurrentUser] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCurrentUser = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/current-user`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      setCurrentUser(response.data);
    } catch (err) {
      if(err.response){
        setError(console.log(err.response.data.message));
      }
    
    } finally {
      setLoading(false);
    }
  };

  useEffect(()=>{
    if( localStorage.getItem('token') ){
      fetchCurrentUser() 
    }
  }, [ localStorage.getItem('token') ])

  return {
    currentUser,
    loading,
    error,
  };
};
