import { useState } from "react";
import axios from "axios";

export const useDeleteCourse = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const deleteCourse = async (id) => {
    setLoading(true);
    try {
      const response = await axios.delete(
        `http://127.0.0.1:8000/api/admin/courses/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      return response.data;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { deleteCourse, loading, error };
};
