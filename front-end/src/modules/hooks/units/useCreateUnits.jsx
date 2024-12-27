import { useState } from "react";
import axios from "axios";

export const useCreateUnits = () => {
  const [unitscreateLoading, setUnitscreateLoading] = useState(false);
  const [unitscreateError, setUnitscreateError] = useState(null);
  const [unitscreateSuccess, setUnitscreateSuccess] = useState(null);

  const createUnits = async (unitsData) => {
    setUnitscreateLoading(true);
    setUnitscreateError(null);
    setUnitscreateSuccess(null);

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
        setUnitscreateSuccess(response.data.message);
      }

      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 422:
          case 400:
            setUnitscreateError(String(err.response.data.error));
            break;
          case 500:
            setUnitscreateError('Internal Server Error. Please try again later. ' + err.response.data.error);
            break;
          default:
            break;
        }
      } else {
        setUnitscreateError('An error occurred while processing your request.');
      }
    } finally {
        setUnitscreateLoading(false);
    }
  };

  return { createUnits, unitscreateLoading, unitscreateError, unitscreateSuccess,
    setUnitscreateError,
    setUnitscreateSuccess
  };
};
