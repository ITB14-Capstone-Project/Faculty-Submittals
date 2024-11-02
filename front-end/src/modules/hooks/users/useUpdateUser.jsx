import { useState } from 'react';
import axios from 'axios';

export const useUpdateUser = () => {
  const [loading, setLoading] = useState(false);
  const [updateErrorMessage , setError] = useState(null);

  const updateUser = async (id, updatedData) => {
    setLoading(true);
    try {
      const response = await axios.put(`http://127.0.0.1:8000/api/users/${id}`, updatedData);
      return response.data;
    } catch (err) {
       if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setError(Object.values(err.response.data.message));
            break;
          case 500:
            setError('Internal Server Error. Please try again later.' + err.response.data.error);
            break;
          default:
            setError('An unexpected error occurred.');
        }
      } else {
        setError('Network error. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return { updateUser, loading, updateErrorMessage };
};
