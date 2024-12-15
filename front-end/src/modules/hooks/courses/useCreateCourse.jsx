import { useState } from "react";
import axios from "axios";


export const useCreateCourse = () => {
  const [createCourseLoading, setCreateCourseLoading] = useState(false);
  const [createCourseError, setCreateCourseError] = useState(null);
  const [createCourseSuccess, setCreateCourseSuccess] = useState(null);

  const createCourse = async (courseData) => {
    setCreateCourseLoading(true);
    setCreateCourseError(null);
    setCreateCourseSuccess(null);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/courses`,
        courseData, 
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      
      setCreateCourseSuccess(response.data.message);  
      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          setCreateCourseError(err.response.data.message)
            break;
          case 422:
            setCreateCourseError(Object.values(err.response.data.message).join(' And, '));
            break;
          case 500:
            setCreateCourseError('Internal Server Error. Please try again later. ' + err.response.data.message);
            break;
          default:
            setCreateCourseError('An unexpected error occurred.');
            break;
        }
      } else {
        setCreateCourseError('Network error or server is down');
      }
    } finally {
      setCreateCourseLoading(false);
    }
  };

  return { createCourse, createCourseLoading, createCourseSuccess, createCourseError, setCreateCourseError,
    setCreateCourseSuccess };
};
