import { useState, useEffect } from "react";
import axios from "axios";

export const useAssignedTeachingLoads = (email) => {
  const [assignedPerFaculty, setAssignedPerFaculty] = useState([]);
  const [assignedTeachingLoad, setAssignedTeachingLoad] = useState([]);
  const [assignedTeachingLoadLoading, setAssignedTeachingLoadLoading] =
    useState(false);
  const [assignedTeachingLoadError, setAssignedTeachingLoadError] =
    useState(null);

 
     const fetchAssignedTeachingLoad = async () => {
      setAssignedTeachingLoadLoading(true);
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/assigned-teaching-load?email=${email}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        );
        setAssignedTeachingLoad(response.data.data); 
      } catch (err) {
        setAssignedTeachingLoadError(err.message);
      } finally {
        setAssignedTeachingLoadLoading(false);
      }
    };

    const fetchAssignedTeachingLoadPerFaculty = async () => {
      try {
        const secondResponse = await axios.get(
          `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/assigned-per-faculty?email=${email}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        );
        setAssignedPerFaculty(secondResponse.data.data); // Set assignedPerFaculty
      } catch (err) {
        setAssignedTeachingLoadError(err.message);
      }
    };

useEffect(() => {
    if (email) {
      fetchAssignedTeachingLoad(); 
      fetchAssignedTeachingLoadPerFaculty(); 
    }
  }, [email]);

  return {
    refetchAssignedTeachingLoadPerFaculty: fetchAssignedTeachingLoadPerFaculty,
    assignedPerFaculty,
    assignedTeachingLoad,
    assignedTeachingLoadLoading,
    assignedTeachingLoadError,
  };
};
