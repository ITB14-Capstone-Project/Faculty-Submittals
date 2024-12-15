import { useState } from "react";
import axios from "axios";

export const useDeleteCourse = () => {
  const [loading, setLoading] = useState(false);
  const [deleteCourseSuccess , setDeleteCourseSuccess ] = useState(null)
  const [deleteCourseError , setDeleteCourseError ] = useState(null)

  const deleteCourse = async (id) => {
    setLoading(true);
    setDeleteCourseSuccess(null)
    setDeleteCourseError(null)

    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/courses/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      if(response.status === 200){
        setDeleteCourseSuccess(response.data.message)
      }
      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 404:
            setDeleteCourseError(err.response.data.message);
            break;
          case 500:
            setDeleteCourseError('Internal Server Error. Please try again later. ');
            break;
          default:
            setDeleteCourseError('An unexpected error occurred.');
        }
      } else {
        setDeleteCourseError('Network error. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return { deleteCourse, loading, deleteCourseSuccess, setDeleteCourseSuccess, deleteCourseError, setDeleteCourseError  };
};
