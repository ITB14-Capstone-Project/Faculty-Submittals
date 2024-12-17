import { useState } from "react";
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
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/teaching-load`,
        teachingLoadData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );

      if (response.status === 201) {
        setCreateTeachingLoadSuccess("Teaching load created successfully.");
      }
      return response.data;
    } catch (err) {

      let errorMessage = "An unexpected error occurred.";

      if (err.response) {
        switch (err.response.status) {
          case 400:
            errorMessage = String(err.response.data.error)
            break;
          case 422:
            errorMessage = String(err.response.data.error)
            break;
          case 500:
            errorMessage = `Internal Server Error. ${err.response.data.error || ""}`;
            break;
          default:
            errorMessage = "An unexpected error occurred.";
        }
      } else {
        errorMessage = "Network error. Please check your connection.";
      }
      setCreateTeachingLoadError(errorMessage);
      
    } finally {
      setCreateTeachingLoadLoading(false);
    }
  };

  // Create multiple teaching loads in batch
  const createTeachingLoadsInBatch = async (teachingLoadDataArray) => {
    setCreateTeachingLoadLoading(true);
    setCreateTeachingLoadError(null);
    setCreateTeachingLoadSuccess(null);

    try {
      const requests = teachingLoadDataArray.map((teachingLoadData) =>
        createTeachingLoad(teachingLoadData)
      );

      const results = await Promise.all(requests);

      if (results.every((result) => result.success !== false)) {
        setCreateTeachingLoadSuccess("All teaching loads have been created successfully.");
      }

      return results;
    } catch (err) {
      setCreateTeachingLoadError("An error occurred during the batch creation.");
    } finally {
      setCreateTeachingLoadLoading(false);
    }
  };

  return {
    createTeachingLoad,
    createTeachingLoadsInBatch,
    createTeachingLoadLoading,
    createTeachingLoadError,
    createTeachingLoadSuccess,
    setCreateTeachingLoadError,
    setCreateTeachingLoadSuccess,
  };
};
