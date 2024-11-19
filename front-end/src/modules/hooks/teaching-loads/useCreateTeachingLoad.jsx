import { useState, useEffect } from "react";
import axios from "axios";

export const useCreateTeachingLoad = () => {
  const [createTeachingLoadLoading, setCreateTeachingLoadLoading] = useState(false);
  const [createTeachingLoadError, setCreateTeachingLoadError] = useState(null);
  const [createTeachingLoadSuccess, setCreateTeachingLoadSuccess] = useState(null);

  const createTeachingLoad = async (teachingLoadData) => {
    setCreateTeachingLoadLoading(true);
    setCreateTeachingLoadError(null);
    setCreateTeachingLoadSuccess(null);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/admin/teaching-load",
        teachingLoadData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if(response.status === 201){
        setCreateTeachingLoadSuccess("Teaching loads for the selected courses have been created successfully.");
      }

      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setCreateTeachingLoadError(err.response.data.message);
            break;
          case 500:
            setCreateTeachingLoadError('Internal Server Error. Please try again later. ');
            break;
          default:
            setCreateTeachingLoadError('An unexpected error occurred.');
        }
      } else {
        setCreateTeachingLoadError('Network error. Please check your connection.');
      }
    } finally {
      setCreateTeachingLoadLoading(false);
    }
  };

  return { createTeachingLoad, createTeachingLoadLoading, createTeachingLoadError, createTeachingLoadSuccess,
    setCreateTeachingLoadError,setCreateTeachingLoadSuccess
  };
};
