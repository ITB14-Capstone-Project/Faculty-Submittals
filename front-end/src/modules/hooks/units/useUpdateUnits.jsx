import { useState } from "react";
import axios from "axios";

export const useUpdateUnits = () => {
  const [unitsUpdateLoading, setUnitsUpdateLoading] = useState(false);
  const [unitsUpdateError, setUnitsUpdateError] = useState(null);
  const [unitsUpdateSuccess, setUnitsUpdateSuccess] = useState(null);

  const updateUnits = async (unitsData, id) => {
    setUnitsUpdateLoading(true);
    setUnitsUpdateError(null);
    setUnitsUpdateSuccess(null);

    try {
      const response = await axios.put(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/units/${id}`,
        unitsData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (response.status === 200) {
        setUnitsUpdateSuccess(response.data.message);
      }

      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 422:
          case 400:
            setUnitsUpdateError(Object.values(err.response.data.error).join(' And, '));
            break;
          case 500:
            setUnitsUpdateError('Internal Server Error. Please try again later. ' + err.response.data.error);
            break;
          default:
            break;
        }
      } else {
        setUnitsUpdateError('An error occurred while processing your request.');
      }
    } finally {
        setUnitsUpdateLoading(false);
    }
  };

  return { updateUnits, unitsUpdateLoading, unitsUpdateError, unitsUpdateSuccess,
    setUnitsUpdateError,
    setUnitsUpdateSuccess
  };
};
