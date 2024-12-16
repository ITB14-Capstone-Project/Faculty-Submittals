import { useState, useEffect } from "react";
import axios from "axios";

export const useFetchUnits = () => {

  const [units, setunitsData] = useState([])
  const [unitsFetchLoading, setUnitsLoading] = useState(false);
  const [unitsFetchError, setUnitsError] = useState(null);
  const [unitsFetchSuccess, setUnitsSuccess] = useState(null);

  const fetchUnits = async () => {
    setUnitsLoading(true);
    setUnitsError(null);
    setUnitsSuccess(null);

    try {
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/units`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (response.status === 200) {
        setunitsData(response.data.data);
      }

      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setUnitsError(Object.values(err.response.data.error).join(' And, '));
            break;
          case 500:
            setUnitsError('Internal Server Error. Please try again later. ' + console.log(err.response.data.error));
            break;
          default:
            setUnitsError('An unexpected error occurred.');
            break;
        }
      } else {
        setUnitsError('An error occurred while processing your request.');
      }
    } finally {
        setUnitsLoading(false);
    }
  };

  useEffect(()=>{
    fetchUnits()
  },[])

  return { refetchUnits: fetchUnits ,units, unitsFetchLoading, unitsFetchError, unitsFetchSuccess};
};
