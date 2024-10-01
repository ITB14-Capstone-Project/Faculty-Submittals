import { useState } from 'react';
import axios from 'axios';

export const useUpdateUser = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateUser = async (id, updatedData) => {
    setLoading(true);
    try {
      const response = await axios.put(`http://127.0.0.1:8000/api/users/${id}`, updatedData);
      return response.data;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { updateUser, loading, error };
};
