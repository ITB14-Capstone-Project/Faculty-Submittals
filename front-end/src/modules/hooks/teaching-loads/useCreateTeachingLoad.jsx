import { useState } from "react";
import axios from "axios";

export const useCreateTeachingLoad = () => {
  const [createTeachingLoadLoading, setCreateTeachingLoadLoading] = useState(false);
  const [createTeachingLoadError, setCreateTeachingLoadError] = useState(null);

  const createTeachingLoad = async (teachingLoadData) => {
    setCreateTeachingLoadLoading(true);
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/admin/teaching-load",
        teachingLoadData
      );
      return response.data;
    } catch (err) {
      setCreateTeachingLoadError(err.message);
    } finally {
      setCreateTeachingLoadLoading(false);
    }
  };

  return { createTeachingLoad, createTeachingLoadLoading, createTeachingLoadError };
};
