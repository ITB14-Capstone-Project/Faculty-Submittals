import { useState, useEffect } from "react";
import axios from "axios";

export const useAssignedTeachingLoads = (email) => {
  const [assignedPerFaculty, setAssignedPerFaculty] = useState([])
  const [assignedTeachingLoad, setAssignedTeachingLoad] = useState([]);
  const [assignedTeachingLoadLoading, setAssignedTeachingLoadLoading] =
    useState(false);
  const [assignedTeachingLoadError, setAssignedTeachingLoadError] =
    useState(null);

  useEffect(() => {
    const fetchAssignedTeachingLoad = async () => {
      setAssignedTeachingLoadLoading(true);
      try {
        // Use query parameters to pass email
        const response = await axios.get(
          `http://127.0.0.1:8000/api/admin/assigned-teaching-load?email=${email}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        );
        setAssignedTeachingLoad(response.data.data); // Adjust based on API response structure

        const secondResponse = await axios.get(
          `http://127.0.0.1:8000/api/admin/assigned-per-faculty?email=${email}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        );
        setAssignedPerFaculty(secondResponse.data.data); 
       
      } catch (err) {
        setAssignedTeachingLoadError(err.message);
      } finally {
        setAssignedTeachingLoadLoading(false);
      }
    };

    if (email) {
      fetchAssignedTeachingLoad(); // Only call API if email is provided
    }
  }, [email]);

  return {
    assignedPerFaculty,
    assignedTeachingLoad,
    assignedTeachingLoadLoading,
    assignedTeachingLoadError,
  };
};
