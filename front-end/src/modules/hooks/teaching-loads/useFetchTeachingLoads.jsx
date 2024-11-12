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
          "http://127.0.0.1:8000/api/admin/teaching-load"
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
          "http://127.0.0.1:8000/api/admin/submittals-summary"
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
