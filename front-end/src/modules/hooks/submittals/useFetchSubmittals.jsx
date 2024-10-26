import { useState, useEffect } from "react";
import axios from "axios";

export const useFetchSubmittals = () => {
  const [submittals, setSubmittals] = useState([]);
  const [submittalsLoading, setSubmittalsLoading] = useState(true);
  const [submittalsError, setSubmittalsError] = useState(null);

  useEffect(() => {
    const fetchSubmittals = async () => {
      setSubmittalsLoading(true);
      try {
        const response = await axios.get(
          "http://127.0.0.1:8000/api/admin/submittals"
        );
        setSubmittals(response.data.data);
      } catch (err) {
        setSubmittalsError(err.message);
      } finally {
        setSubmittalsLoading(false);
      }
    };

    fetchSubmittals();
  }, []);

  return { submittals, submittalsLoading, submittalsError };
};
