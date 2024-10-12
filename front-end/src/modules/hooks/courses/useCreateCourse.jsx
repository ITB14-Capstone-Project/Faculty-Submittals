import { useState } from "react";
import axios from "axios";

export const useCreateCourse = () => {
  const [createCourseLoading, setCreateCourseLoading] = useState(false);
  const [createCourseError, setCreateCourseError] = useState(null);

  const createCourse = async (courseData) => {
    setCreateCourseLoading(true);
    try {
      console.log(courseData)

      const response = await axios.post(
        "http://127.0.0.1:8000/api/admin/courses",
        courseData
      );
      return response.data;
    } catch (err) {
      setCreateCourseError(err.message);
    } finally {
      setCreateCourseLoading(false);
    }
  };

  return { createCourse, createCourseLoading, createCourseError };
};
