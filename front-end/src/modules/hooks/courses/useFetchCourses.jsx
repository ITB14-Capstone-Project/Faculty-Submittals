
import { useState, useEffect } from "react";
import axios from "axios";

export const useFetchCourses = () => {
  const [courses, setCourses] = useState([]);
  const [distinctCourses, setDistinctCourses] = useState([]);
  const [fetchCoursesLoading, setFetchCoursesLoading] = useState(true);
  const [fetchCoursesError, setFetchCoursesError] = useState(null);

  const fetchCourses = async () => {
    setFetchCoursesLoading(true); // Set loading state before the request
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/courses`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      const response2 = await axios.get(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/distinct-courses`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      setDistinctCourses(response2.data.data);
      setCourses(response.data);
      setFetchCoursesError(null); // Clear any previous errors
    } catch (err) {
      setFetchCoursesError(err.message);
    } finally {
      setFetchCoursesLoading(false);
    }
  };

  // Initial data fetch on component mount
  useEffect(() => {
    fetchCourses();
  }, []);

  // Return the courses, loading state, errors, and the refetch function
  return {
    distinctCourses,
    courses,
    fetchCoursesLoading,
    fetchCoursesError,
    refetchCourses: fetchCourses,
  };
};
