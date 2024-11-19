// import { useState, useEffect } from "react";
// import axios from "axios";

// export const useFetchCourses = () => {
//   const [courses, setCourses] = useState([]);
//   const [fetchCoursesLoading, setFetchCoursesLoading] = useState(true);
//   const [fetchCoursesError, setFetchCoursesError] = useState(null);

//   useEffect(() => {
//     const fetchCourses = async () => {
//       try {
//         const response = await axios.get(
//           "http://127.0.0.1:8000/api/admin/courses"
//         );
//         setCourses(response.data);
//       } catch (err) {
//         setFetchCoursesError(err.message);
//       } finally {
//         setFetchCoursesLoading(false);
//       }
//     };

//     fetchCourses();
//   }, []);

//   return { courses, fetchCoursesLoading, fetchCoursesError, refetchCourses: };
// };

import { useState, useEffect } from "react";
import axios from "axios";

export const useFetchCourses = () => {
  const [courses, setCourses] = useState([]);
  const [fetchCoursesLoading, setFetchCoursesLoading] = useState(true);
  const [fetchCoursesError, setFetchCoursesError] = useState(null);

  const fetchCourses = async () => {
    setFetchCoursesLoading(true); // Set loading state before the request
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/admin/courses", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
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
    courses,
    fetchCoursesLoading,
    fetchCoursesError,
    refetchCourses: fetchCourses,
  };
};
