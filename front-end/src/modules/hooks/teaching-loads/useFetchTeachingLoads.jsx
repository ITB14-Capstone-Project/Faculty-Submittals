import { useState, useEffect } from "react";
import axios from "axios";

export const useFetchTeachingLoads = () => {
  const [teachingLoads, setTeachingLoads] = useState([]);
  const [teachingLoadsLoading, setTeachingLoadsLoading] = useState(true);
  const [teachingLoadsError, setTteachingLoadsError] = useState(null);

  useEffect(() => {
    const fetchTeachingLoads = async () => {
      try {
        const response = await axios.get(
          "http://127.0.0.1:8000/api/admin/teaching-load"
        );
        setTeachingLoads(response.data.data);
      } catch (err) {
        setTteachingLoadsError(err.message);
      } finally {
        setTeachingLoadsLoading(false);
      }
    };

    fetchTeachingLoads();
  }, []);

  return { teachingLoads, teachingLoadsLoading, teachingLoadsError };
};
