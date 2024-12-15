import { useState } from "react";
import axios from "axios";

export const useDeleteUser = () => {
  const [loading, setLoading] = useState(false);
  const [deleteErrorMessage, setError] = useState(null);

  const deleteUser = async (id) => {
    setLoading(true);
    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/users/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 404:
            setError(err.response.data.message);
            break;
          case 500:
            setError('Internal Server Error. Please try again later.');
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

  return { deleteUser, loading, deleteErrorMessage };
};
