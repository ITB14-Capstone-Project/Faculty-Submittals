import { useState } from "react";
import axios from "axios";

export const useUpdateCourse = () => {
  const [loading, setLoading] = useState(false);
  const [updateCourseSuccess , setUpdateCourseSuccess ] = useState(null)
  const [updateCourseError , setUpdateCourseError ] = useState(null)

  const updateCourse = async (id, updatedData) => {
    setLoading(true);
    setUpdateCourseSuccess(null)
    setUpdateCourseError(null)
    
    try {
      const response = await axios.put(
        `http://127.0.0.1:8000/api/admin/courses/${id}`,
        updatedData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      if(response.status === 200){
        setUpdateCourseSuccess(response.data.message)
      }
      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 404:
          case 422:
            setUpdateCourseError(err.response.data.message);
            break;
          case 500:
            setUpdateCourseError('Internal Server Error. Please try again later. ');
            break;
          default:
            setUpdateCourseError('An unexpected error occurred.');
        }
      } else {
        setUpdateCourseError('Network error. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return { updateCourse, loading, updateCourseSuccess, updateCourseError,
           setUpdateCourseSuccess, setUpdateCourseError  };
};
