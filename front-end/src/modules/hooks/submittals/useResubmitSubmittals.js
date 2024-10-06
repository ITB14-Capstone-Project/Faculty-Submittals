import { useState } from "react";
import axios from "axios";

export const useResubmitSubmittals = () => {
  const [resubmit_loading, setLoading] = useState(false);
  const [resubmit_error, setError] = useState(null);

  const resubmitSubmittals = async (id) => {
    setLoading(true);
    try {
      const response = await axios.post(
        `http://127.0.0.1:8000/api/admin/resubmit-submittals/${id}`
      );
      return response.message;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { resubmitSubmittals, resubmit_loading, resubmit_error };
};
