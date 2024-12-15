import { useState } from "react";
import axios from "axios";

export const useDeleteMastery = () => {
  const [masteryDeleteLoading, setDeleteMasteryLoading] = useState(false);
  const [masteryDeleteError, setDeleteMasteryError] = useState(null);
  const [masteryDeleteSuccess, setDeleteMasterySuccess] = useState(null);

  const deleteMastery = async (masteryID) => {
    setDeleteMasteryLoading(true);
    setDeleteMasteryError(null);
    setDeleteMasterySuccess(null);

    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/mastery/${masteryID}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (response.status === 200) {
        setDeleteMasterySuccess(response.data.message);
      }

      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
            setDeleteMasteryError(Object.values(err.response.data.message).join(' And, '));
            break;
          case 500:
            setDeleteMasteryError('Internal Server Error. Please try again later. ' + err.response.data.message);
            break;
          default:
            setDeleteMasteryError('An unexpected error occurred.');
            break;
        }
      } else {
        setDeleteMasteryError('An error occurred while processing your request.');
      }
    } finally {
        setDeleteMasteryLoading(false);
    }
  };

  return { deleteMastery, masteryDeleteLoading, masteryDeleteError, masteryDeleteSuccess, 
    setDeleteMasteryError, setDeleteMasterySuccess};
};
