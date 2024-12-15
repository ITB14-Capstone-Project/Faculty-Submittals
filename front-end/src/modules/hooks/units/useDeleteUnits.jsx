import { useState } from "react";
import axios from "axios";

export const useDeleteUnits = () => {
  const [unitsDeleteLoading, setUnitsDeleteLoading] = useState(false);
  const [unitsDeleteError, setUnitsDeleteError] = useState(null);
  const [unitsDeleteSuccess, setUnitsDeleteSuccess] = useState(null);

  const deleteUnits = async (unitsData, id) => {
    setUnitsDeleteLoading(true);
    setUnitsDeleteError(null);
    setUnitsDeleteSuccess(null);

    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/units/${id}`,
        unitsData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (response.status === 200) {
        setUnitsDeleteSuccess(response.data.message);
      }

      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
            setUnitsDeleteError(Object.values(err.response.data.error).join(' And, '));
            break;
          case 500:
            setUnitsDeleteError('Internal Server Error. Please try again later. ' + err.response.data.error);
            break;
          default:
            setUnitsDeleteError('An unexpected error occurred.');
            break;
        }
      } else {
        setUnitsDeleteError('An error occurred while processing your request.');
      }
    } finally {
        setUnitsDeleteLoading(false);
    }
  };

  return { deleteUnits, unitsDeleteLoading, unitsDeleteError, unitsDeleteSuccess};
};
