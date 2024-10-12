import { useState, useEffect } from "react";
import axios from "axios";

export const useFetchPrivileges = () => {
  const [privileges, setPrivileges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPrivileges = async () => {
      try {
        const response = await axios.get(
          "http://127.0.0.1:8000/api/admin/privileges"
        );
        setPrivileges(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPrivileges();
  }, []);

  return { privileges, loading, error };
};
