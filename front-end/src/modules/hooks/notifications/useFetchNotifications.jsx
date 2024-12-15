import { useEffect, useState } from 'react';
import axios from 'axios';

export const useFetchNotifications = (type, id) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchNotifications = async () => {
    setLoading(true);
    setError(null);

    let url;
    if ((type === 'admin') && id) {
      url = `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/notifications`;
    } else if ((type === 'faculty') && id) {
      url = `${import.meta.env.VITE_APP_BACKEND_URL}/api/faculty/notifications?user_id=${id}`;
    } else {
      setError('Invalid parameters. Please provide a valid type and ID.');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      setLoading(false);

      if (response.status === 200) {
        setNotifications(response.data.notifications || []);
      } else {
        setError('Failed to fetch notifications.');
      }
    } catch (err) {
      setLoading(false);

      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setError(
              Object.values(err.response.data.errors || {})
                .join(', ') || 'Validation error.'
            );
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
    if (type && id) {
      fetchNotifications();
    }
  }, [type, id]); 

  return {
    notifications,
    loading,
    error,
    refetchNotifications: fetchNotifications, 
  };
};
