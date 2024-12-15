import { useState, useEffect } from "react";
import axios from "axios";

export const useFetchOverallTeachingLoads = (email) => {
  const [overallSubmittalsSummary, setOverallSubmittalsSummary] = useState([]);
  const [overallSubmittalsSummaryLoading, setOverallSubmittalsSummaryLoading] =
    useState(false);
  const [overallSubmittalsSummaryError, setOverallSubmittalsSummaryError] =
    useState(null);

  useEffect(() => {
    const fetchOverallSubmittalsSummary = async () => {
        setOverallSubmittalsSummaryLoading(true);
      try {
        // Use query parameters to pass email
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/overall-submittals-summary?email=${email}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        );
        setOverallSubmittalsSummary(response.data); // Adjust based on API response structure
      } catch (err) {
        setOverallSubmittalsSummaryError(err.message);
      } finally {
        setOverallSubmittalsSummaryLoading(false);
      }
    };

    if (email) {
        fetchOverallSubmittalsSummary(); // Only call API if email is provided
    }
  }, [email]);

  return {
    overallSubmittalsSummary,
    overallSubmittalsSummaryLoading,
    overallSubmittalsSummaryError,
  };
};
