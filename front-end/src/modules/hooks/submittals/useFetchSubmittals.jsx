import { useState, useEffect } from "react";
import axios from "axios";

export const useFetchSubmittals = () => {
  const [submittals, setSubmittals] = useState([]);
  const [notYetCompletedSubmittals, setnotYetCompletedSubmittals] = useState([]);
  const [submittalsLoading, setSubmittalsLoading] = useState(true);
  const [submittalsError, setSubmittalsError] = useState(null);


    const fetchSubmittals = async () => {
      try {
        setSubmittalsLoading(true);
        
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/submittals`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        );
        setSubmittals(response.data.data);

        const response2 = await axios.get(`${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/submittals-incomplete`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          })

        setnotYetCompletedSubmittals(response2.data)

      } catch (err) {
        setSubmittalsError(err.message);
      } finally {
        setSubmittalsLoading(false);
      }
    };

  useEffect(() => {
    fetchSubmittals();
  }, []);

  return { submittals, notYetCompletedSubmittals, submittalsLoading, submittalsError, refetchSubmittals: fetchSubmittals};
};
