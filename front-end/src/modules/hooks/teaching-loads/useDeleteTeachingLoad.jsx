import { useState } from "react";
import axios from "axios";

export const useDeleteTeachingLoad = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const deleteTeachingLoad = async (id) => {
    setLoading(true);
    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/teaching-load/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      return response.data;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { deleteTeachingLoad, loading, error };
};
