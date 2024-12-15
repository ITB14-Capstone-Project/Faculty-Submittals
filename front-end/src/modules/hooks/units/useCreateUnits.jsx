import { useState } from "react";
import axios from "axios";

export const useCreateUnits = () => {
  const [unitsLoading, setUnitsLoading] = useState(false);
  const [unitsError, setUnitsError] = useState(null);
  const [unitsSuccess, setUnitsSuccess] = useState(null);

  const createUnits = async (unitsData) => {
    setUnitsLoading(true);
    setUnitsError(null);
    setUnitsSuccess(null);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/units`,
        unitsData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (response.status === 201) {
        setUnitsSuccess(response.data.message);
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
            setUnitsError('Internal Server Error. Please try again later. ' + err.response.data.error);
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

  return { createUnits, unitsLoading, unitsError, unitsSuccess};
};
