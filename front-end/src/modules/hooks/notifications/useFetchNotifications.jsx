import { useEffect, useState } from 'react';
import axios from 'axios';

export const useFetchNotifications = (type, id) => {
  const [notifications, setNotifications] = useState({});
  const [error, setError] = useState(null);

  const fetchNotifications = async (id) => {
    setError(null);

    let url = `http://127.0.0.1:8000/api/admin/notifications`; // Default API URL

    if (type === 'faculty' && id) {
      url = `http://127.0.0.1:8000/api/admin/notifications`; // You can adjust the URL or use the same one for both cases
    }

    try {
      // POST request with the ID as the request body
      const response = await axios.post(url, { id }); // Send `id` in the body of the request

      if (response.status === 200) {
        setNotifications(response.data.notifications || {});
      } else {
        setError('Failed to fetch notifications.');
      }
    } catch (err) {
      // Handle different error types based on response status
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
    if (id) {
      fetchNotifications(id);  // Fetch notifications when ID is provided
    } else {
      fetchNotifications();  // Fetch global notifications for other types
    }
  }, [id, type]);

  return { notifications, error };
};
