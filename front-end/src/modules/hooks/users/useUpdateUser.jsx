import { useState } from 'react';
import axios from 'axios';

export const useUpdateUser = () => {
  const [loading, setLoading] = useState(false);
  const [updateErrorMessage , setError] = useState(null);
  const [updateSuccessMessage , setupdateSuccessMessage] = useState(null);

  const updateUser = async (id, updatedData) => {
    setLoading(true);
    setError(null)
    setupdateSuccessMessage(null)

    try {
      const response = await axios.put(`${import.meta.env.VITE_APP_BACKEND_URL}/api/users/${id}`, updatedData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        if(response.status === 200){
          setupdateSuccessMessage(response.data.message)
        }
      return response.data;
    } catch (err) {
       if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setError(String(
                err.response.data.message.firstname ||
                err.response.data.message.lastname ||
                err.response.data.message.middlename || 
                err.response.data.message.gender || 
                err.response.data.message.email || 
                err.response.data.message.password || 
                err.response.data.message.employment_status 
            ));
            break;
          case 500:
            setError('Internal Server Error. Please try again later.' + err.response.data.error);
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

  return { updateUser, loading, updateErrorMessage, updateSuccessMessage, setupdateSuccessMessage};
};
