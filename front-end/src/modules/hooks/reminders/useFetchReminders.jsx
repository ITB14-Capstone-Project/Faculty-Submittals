import { useEffect, useState } from 'react';
import axios from 'axios';

export const useFetchReminders = (type, id) => {
  const [reminder, setReminder] = useState({});
  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState(null);

  const fetchReminder = async () => {
    setLoading(true);  
    setError(null);   


    let url = (type === 'admin_dean' || type === "admin_department_chair" || type === "admin_secretary" && id) ? 
    `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/reminder`
    :
    `${import.meta.env.VITE_APP_BACKEND_URL}/api/faculty/reminder?user_id=${id}`;

    try {
      const response = await axios.get(url,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
      setLoading(false); 

      if (response.status === 200) {
        setReminder(response.data.reminder || []);
      } else {
        setError('Failed to fetch reminders.');
      }
    } catch (err) {
      setLoading(false); 
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setError(Object.values(err.response.data.errors || {}).join(', '));
            break;
          case 500:
            setError('Internal Server Error. Please try again later.');
            break;
          default:
            setError('An unexpected error occurred.');
        }
      } else {
        setError('Network error. Please check your connection.');
      }
    }
  };

  useEffect(() => {
    fetchReminder();
  }, [type, id]);

  return { reminder, loading, error };
};
