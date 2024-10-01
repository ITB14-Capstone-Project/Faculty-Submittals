import { useState } from "react";
import axios from "axios";

export const useCreatePrivilege = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createPrivilege = async (privilegeData) => {
    setLoading(true);
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/admin/privileges",
        privilegeData
      );
      return response.data;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { createPrivilege, loading, error };
};
