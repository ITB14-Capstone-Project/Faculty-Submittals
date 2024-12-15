import { useState } from "react";
import axios from "axios";

export const useUpdateTeachingLoad = () => {
  const [loading, setLoading] = useState(false);
  const [UpdateTeachingLoadSuccess, setUpdateTeachingLoadSuccess] = useState(null);
  const [UpdateTeachingLoadError, setUpdateTeachingLoadError] = useState(null);

  const updateTeachingLoad = async (id, updatedData) => {
    setLoading(true);
    setUpdateTeachingLoadSuccess(null)
    setUpdateTeachingLoadError(null)

    try {
      const response = await axios.put(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/teaching-load/${id}`,
        updatedData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      if(response.status === 200){
        setUpdateTeachingLoadSuccess(response.data.message)
      }

      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setUpdateTeachingLoadError(err.response.data.message);
            break;
          case 500:
            setUpdateTeachingLoadError('Internal Server Error. Please try again later. ');
            break;
          default:
            setUpdateTeachingLoadError('An unexpected error occurred.');
        }
      } else {
        setUpdateTeachingLoadError('Network error. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return { updateTeachingLoad, loading, UpdateTeachingLoadSuccess, UpdateTeachingLoadError,
           setUpdateTeachingLoadSuccess, setUpdateTeachingLoadError  };
};
