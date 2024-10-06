import { useState } from "react";
import axios from "axios";

export const useApproveSubmittals = () => {
  const [approve_loading, setLoading] = useState(false);
  const [approve_error, setError] = useState(null);

  const approveSubmittals = async (id) => {
    setLoading(true);
    try {
      const response = await axios.post(
        `http://127.0.0.1:8000/api/admin/approve-submittals/${id}`
      );
      return response.message;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { approveSubmittals, approve_loading, approve_error };
};
