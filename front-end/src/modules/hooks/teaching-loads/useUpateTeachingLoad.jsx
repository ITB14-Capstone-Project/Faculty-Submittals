import { useState } from "react";
import axios from "axios";

export const useUpdateTeachingLoad = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateTeachingLoad = async (id, updatedData) => {
    setLoading(true);
    try {
      const response = await axios.put(
        `http://127.0.0.1:8000/api/admin/teaching-load/${id}`,
        updatedData,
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

  return { updateTeachingLoad, loading, error };
};
