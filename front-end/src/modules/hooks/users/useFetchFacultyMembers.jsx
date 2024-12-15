import { useState, useEffect } from "react";
import axios from "axios";

export const useFetchFacultyMembers = () => {
  const [facultyMembers, setFacultyMembers] = useState([]);
  const [fetchFacultyMembersLoading, setFetchFacultyMembersLoading] = useState(true);
  const [fetchFacultyMembersError, setFetchFacultyMembersError] = useState(null);

  useEffect(() => {
    const fetchFacultyMembers = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_APP_BACKEND_URL}/api/faculty-members`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          });
        setFacultyMembers(response.data.data);
      } catch (err) {
        setFetchFacultyMembersError(err.message);
      } finally {
        setFetchFacultyMembersLoading(false);
      }
    };

    fetchFacultyMembers();
  }, []);

  return { facultyMembers, fetchFacultyMembersLoading, fetchFacultyMembersError };
};
