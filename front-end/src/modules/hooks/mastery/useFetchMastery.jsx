import { useState, useEffect } from "react";
import axios from "axios";

export const useFetchMastery = () => {
  const [masteryData, setMasteryData] = useState([]);
  const [distinctMasteryData, setDistinctMasteryData] = useState([]);
  const [masteryFetchLoading, setMasteryFetchLoading] = useState(false);
  const [masteryFetchError, setMasteryFetchError] = useState(null);
  const [masteryFetchSuccess, setMasteryFetchSuccess] = useState(null);

  const fetchMastery = async () => {
    setMasteryFetchLoading(true);
    setMasteryFetchError(null);
    setMasteryFetchSuccess(null);

    try {
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/mastery`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );  

      const response2 = await axios.get(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/distinct-mastery`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (response.status === 200 && response2.status === 200) {
        setMasteryData(response.data.data);
        setDistinctMasteryData(response2.data.data);
      }
      
      return response.data.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setMasteryFetchError(Object.values(err.response.data.message).join(' And, '));
            break;
          case 500:
            setMasteryFetchError('Internal Server Error. Please try again later. ' + err.response.data.message);
            break;
          default:
            setMasteryFetchError('An unexpected error occurred.');
            break;
        }
      } else {
        setMasteryFetchError('An error occurred while processing your request.');
      }
    } finally {
        setMasteryFetchLoading(false);
    }
  };

  useEffect(()=>{
    fetchMastery()
  },[])

  return { refetchMasteryData: fetchMastery, distinctMasteryData, masteryData, fetchMastery, masteryFetchLoading, masteryFetchError, masteryFetchSuccess};
};
