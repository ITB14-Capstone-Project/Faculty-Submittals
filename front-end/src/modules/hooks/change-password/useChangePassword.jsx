import { useState } from "react";
import axios from "axios";

export const useChangePassword = () => {
  const [changePasswordLoading, setchangePasswordLoading] = useState(false);
  const [changePasswordError, setchangePasswordError] = useState(null);
  const [changePasswordSuccess, setchangePasswordSuccess] = useState(null);

  const changePassword = async (changePasswordData) => {
    setchangePasswordLoading(true);
    setchangePasswordError(null);
    setchangePasswordSuccess(null);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/change-password`,
        changePasswordData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (response.status === 200) {
        setchangePasswordSuccess(response.data.message);
      }

      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setchangePasswordError(err.response.data.error);
            break;
          case 500:
            setchangePasswordError('Internal Server Error. Please try again later. ' + err.response.data.error);
            break;
          default:
            setchangePasswordError('An unexpected error occurred.');
            break;
        }
      } else {
        setchangePasswordError('An error occurred while processing your request.');
      }
    } finally {
      setchangePasswordLoading(false);
    }
  };

  return { changePassword, changePasswordLoading, changePasswordError,
    changePasswordSuccess
  };
};
