import { useState } from "react";
import axios from "axios";

export const useRegisterAccount = () => {
  const [registerLoading, setregisterLoading] = useState(false);
  const [registerError, setregisterError] = useState(null);
  const [registerSuccess, setregisterSuccess] = useState(null);

  const registerAccount = async (registerData) => {
    setregisterLoading(true);
    setregisterError(null);
    setregisterSuccess(null);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/register`,
        registerData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (response.status === 201) {
        setregisterSuccess(response.data.message);
      }

      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setregisterError(Object.values(err.response.data.error).join(' And, '));
            break;
          case 500:
            setregisterError('Internal Server Error. Please try again later. ' + err.response.data.error);
            break;
          default:
            setregisterError('An unexpected error occurred.');
            break;
        }
      } else {
        setregisterError('An error occurred while processing your request.');
      }
    } finally {
      setDocumentLoading(false);
    }
  };

  return { registerAccount, registerLoading, registerError,
    registerSuccess, setregisterError, setregisterSuccess
  };
};
