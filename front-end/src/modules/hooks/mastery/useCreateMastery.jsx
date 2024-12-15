import { useState } from "react";
import axios from "axios";

export const useCreateMastery = () => {
  const [masteryLoading, setMasteryLoading] = useState(false);
  const [masteryError, setMasteryError] = useState(null);
  const [masterySuccess, setMasterySuccess] = useState(null);

  const createMastery = async (masteryData) => {
    setMasteryLoading(true);
    setMasteryError(null);
    setMasterySuccess(null);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/mastery`,
        masteryData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      return setMasterySuccess(response.data.message);
      
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setMasteryError(Object.values(err.response.data.error).join(' And, '));
            break;
          case 500:
            setMasteryError('Internal Server Error. Please try again later. ' + err.response.data.error);
            break;
          default:
            setMasteryError('An unexpected error occurred.');
            break;
        }
      } else {
        setMasteryError('An error occurred while processing your request.' );
      }
    } finally {
        setMasteryLoading(false);
    }
  };

  return { createMastery, masteryLoading, masteryError, masterySuccess,
           setMasteryError,setMasterySuccess
         };
};
