import { useState } from "react";
import axios from "axios";

export const useApproveSubmittals = () => {
  const [approve_loading, setLoading] = useState(false);
  const [approved_message, setApprovedMessage] = useState(null);
  const [approve_error, setError] = useState(null);

  const approveSubmittals = async (approved_by, id) => {
    setLoading(true);
    setError(null);
    setApprovedMessage(null);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/approve-submittals/${id}`, 
        { approved_by },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (response.status === 200) {
        setApprovedMessage(response.data.message);
      }

      return response.data.message; 

    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setError(Object.values(err.response.data.message)); 
            break;
          case 500:
            setError('Internal Server Error. Please try again later.');
            break;
          default:
            setError('An unexpected error occurred.');
        }
      } else {
        setError('Network error. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return { approveSubmittals, approve_loading, approved_message, approve_error };
};
