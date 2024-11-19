import { useEffect, useState } from "react";
import axios from "axios";

import { useToastMessage } from "../useToastMessage";

export const useCreateCourse = () => {
  const { notify } = useToastMessage()
  const [createCourseLoading, setCreateCourseLoading] = useState(false);
  const [createCourseError, setCreateCourseError] = useState(null);
  const [createCourseSuccess, setCreateCourseSuccess] = useState(null);

  const createCourse = async (courseData) => {
    setCreateCourseLoading(true);
    setCreateCourseError(null);
    setCreateCourseSuccess(null);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/admin/courses",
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
