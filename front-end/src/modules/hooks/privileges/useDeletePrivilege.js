import { useState } from "react";
import axios from "axios";

export const useDeletePrivilege = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const deletePrivilege = async (id) => {
    setLoading(true);
    try {
      const response = await axios.delete(
        `http://127.0.0.1:8000/api/admin/privileges/${id}`
      );
      return response.data;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { deletePrivilege, loading, error };
};
