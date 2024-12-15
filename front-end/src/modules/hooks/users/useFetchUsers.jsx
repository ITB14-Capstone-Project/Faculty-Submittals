import { useState, useEffect } from "react";
import axios from "axios";

export const useFetchUsers = () => {
  const [users, setUsers] = useState([]);
  const [fetchUsersLoading, setFetchUsersLoading] = useState(true);
  const [fetchUsersError, setFetchUsersError] = useState(null);

  const fetchUsers = async () => {
    try {
      setFetchUsersLoading(true);
      const response = await axios.get(`${import.meta.env.VITE_APP_BACKEND_URL}/api/users`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
      setUsers(response.data.data);
    } catch (err) {
      setFetchUsersError(err.message);
    } finally {
      setFetchUsersLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return { users, fetchUsersLoading, fetchUsersError, refetchUsers: fetchUsers };
};
