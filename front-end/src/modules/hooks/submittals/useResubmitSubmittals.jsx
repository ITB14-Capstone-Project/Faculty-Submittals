import { useState, useEffect } from "react";
import axios from "axios";
import { useToastMessage } from "../useToastMessage"

export const useResubmitSubmittals = () => {
  const { notify } = useToastMessage()

  const [resubmit_loading, setLoading] = useState(false);
  const [resubmit_error, setError] = useState(null);
  const [resubmit_success, setSuccess] = useState(null);

  const resubmitSubmittals = async (id, comment) => {
    setLoading(true)
    setError(null)
    setSuccess(null)

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/resubmit-submittals/${id}`, 
        { resubmission_message:comment },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      if(response.status === 200){
        setSuccess(response.data.message)
      }
      return response.message;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setError(err.response.data.message); 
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

  useEffect(()=>{
      resubmit_error && notify('error',resubmit_error)
  },[ resubmit_error , resubmit_success ], notify)

  return { resubmitSubmittals };
};
