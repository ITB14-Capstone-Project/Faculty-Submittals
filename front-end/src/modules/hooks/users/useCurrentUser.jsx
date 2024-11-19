import { useState } from "react";
import axios from "axios";

export const useCurrentUser = () => {
  const [currentUser, setCurrentUser] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCurrentUser = async (id) => {
    try {
      setLoading(true);
      const response = await axios.get(
        `http://127.0.0.1:8000/api/current-user/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      setCurrentUser(response.data);
    } catch (err) {
      setError(console.log(err.message));
    } finally {
      setLoading(false);
    }
  };

  return {
    currentUser,
    loading,
    error,
    fetchCurrentUser,
  };
};
