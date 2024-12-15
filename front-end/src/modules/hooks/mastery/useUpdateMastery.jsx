import { useState } from "react";
import axios from "axios";

export const useUpdateMastery = () => {
  const [masteryUpdateLoading, setMasteryUpdateLoading] = useState(false);
  const [masteryUpdateError, setMasteryUpdateError] = useState(null);
  const [masteryUpdateSuccess, setMasteryUpdateSuccess] = useState(null);

  const updateMastery = async (masteryData, id) => {
    setMasteryUpdateLoading(true);
    setMasteryUpdateError(null);
    setMasteryUpdateSuccess(null);

    try {
      const response = await axios.put(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/mastery/${id}`,
        masteryData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (response.status === 200) {
        setMasteryUpdateSuccess(response.data.message);
      }

      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setMasteryUpdateError(Object.values(err.response.data.error).join(' And, '));
            break;
          case 500:
            setMasteryUpdateError('Internal Server Error. Please try again later. ' + err.response.data.error);
            break;
          default:
            setMasteryUpdateError('An unexpected error occurred.');
            break;
        }
      } else {
        setMasteryUpdateError('An error occurred while processing your request.');
      }
    } finally {
        setMasteryUpdateLoading(false);
    }
  };

  return { updateMastery, masteryUpdateLoading, masteryUpdateError, masteryUpdateSuccess,
           setMasteryUpdateError,setMasteryUpdateSuccess
         };
};
