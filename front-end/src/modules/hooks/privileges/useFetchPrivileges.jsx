import { useState, useEffect } from "react";
import axios from "axios";

export const useFetchPrivileges = () => {
  const [fetch_privileges, setPrivileges] = useState([]);
  const [privilege_loading, setLoading] = useState(true);
  const [privilege_error, setError] = useState(null);

    const fetchPrivileges = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/privileges`, {
            headers:{
               "Authorization" : `Bearer ${localStorage.getItem('token')}`
            }
          }
        );
        if(response.status === 200){
          setPrivileges(response.data.data);  // Store the fetched privileges
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
  useEffect(() => {
    fetchPrivileges();
  }, []);  // Only fetch on initial mount

  return { fetch_privileges, privilege_loading, privilege_error };
};
