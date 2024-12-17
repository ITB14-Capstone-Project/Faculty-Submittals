import { useState, useEffect } from "react";
import axios from "axios";

export const useFetchTeachingLoads = () => {
  const [teachingLoads, setTeachingLoads] = useState([]);
  const [teachingLoadsLoading, setTeachingLoadsLoading] = useState(true);
  const [teachingLoadsError, setTteachingLoadsError] = useState(null);

  const [submittalsSummary, setSubmittalsSummary] = useState([]);
  const [submittalsSummaryLoading, setSubmittalsSummaryLoading] =
    useState(true);
  const [submittalsSummaryError, setSubmittalsSummaryError] = useState(null);

  useEffect(() => {
    const fetchTeachingLoads = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/teaching-load`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        );
        setTeachingLoads(response.data.data);
      } catch (err) {
        setTteachingLoadsError(err.message);
      } finally {
        setTeachingLoadsLoading(false);
      }
    };

    fetchTeachingLoads();

    const fetchSubmittalsSummary = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/submittals-summary`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        );
        
        setSubmittalsSummary(response.data);
      } catch (err) {
        setSubmittalsSummaryError(err.message);
      } finally {
        setSubmittalsSummaryLoading(false);
      }
    };

    fetchSubmittalsSummary();
  }, []);

  return {
    teachingLoads,
    teachingLoadsLoading,
    teachingLoadsError,
    submittalsSummary,
    submittalsSummaryLoading,
    submittalsSummaryError,
  };
};
