import { useState, useEffect } from "react";
import axios from "axios";

export const useFetchPrivileges = () => {
  const [fetch_privileges, setPrivileges] = useState([]);
  const [privilege_loading, setLoading] = useState(true);
  const [privilege_error, setError] = useState(null);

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

  return { fetch_privileges, privilege_loading, privilege_error };
};
