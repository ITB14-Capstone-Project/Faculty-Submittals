import { useState } from "react";
import axios from "axios";

export const useUpdatePrivilege = () => {
  const [create_privilege_loading, setCreateLoading] = useState(false);
  const [create_privilege_error, setCreateError] = useState(null);
  const [create_privilege_success, setCreateSuccess] = useState(null);

  const createPrivilege = async (privilegesToUpdate) => {
    try {
      setCreateLoading(true);
      setCreateError(null);
      setCreateSuccess(null);

      const response = await axios.put(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/privileges/batch-update`,
        privilegesToUpdate,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (response.status === 200) {
        setCreateSuccess(response.data.message);
      }

      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setCreateError(Object.values(err.response.data.errors).join(", "));
            break;
          case 500:
            setCreateError("Internal Server Error. Please try again later.");
            break;
          default:
            setCreateError("An unexpected error occurred.");
        }
      } else {
        setCreateError("Network error. Please check your connection.");
      }
    } finally {
      setCreateLoading(false);
    }
  };

  return {
    createPrivilege,
    create_privilege_loading,
    create_privilege_error,
    create_privilege_success,
  };
};
