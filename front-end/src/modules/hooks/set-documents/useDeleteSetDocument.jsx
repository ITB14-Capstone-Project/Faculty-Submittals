import { useState } from "react";
import axios from "axios";

export const useDeleteSetDocument = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const deleteSetDocument = async (id) => {
    setLoading(true);
    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/set-documents/${id}`,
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

  return { deleteSetDocument, loading, error };
};
