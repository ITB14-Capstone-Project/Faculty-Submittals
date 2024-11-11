import { useEffect, useState } from 'react';
import axios from 'axios';

export const useFetchNotifications = (type, id) => {
  const [notifications, setNotifications] = useState({});
  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState(null);

  const fetchNotifications = async () => {
    setLoading(true);  
    setError(null);   

    let url = 'http://127.0.0.1:8000/api/admin/notifications';
    if (type === 'faculty' || type === 'faculty_member' && id) {
      url = `http://127.0.0.1:8000/api/faculty/notifications?user_id=${id}`;
    }

    try {
      const response = await axios.get(url);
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
    fetchNotifications();
  }, []);

  return { notifications, loading, error, refetchNotification:fetchNotifications };
};
