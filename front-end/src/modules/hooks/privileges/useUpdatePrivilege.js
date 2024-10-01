import { useState } from "react";
import axios from "axios";

export const useUpdatePrivilege = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updatePrivilege = async (id, updatedData) => {
    setLoading(true);
    try {
      const response = await axios.put(
        `http://127.0.0.1:8000/api/admin/privileges/${id}`,
        updatedData
      );
      return response.data;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { updatePrivilege, loading, error };
};
