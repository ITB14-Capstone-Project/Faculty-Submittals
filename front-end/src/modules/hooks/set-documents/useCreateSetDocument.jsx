import { useState, useEffect } from "react";
import axios from "axios";
import { useToastMessage } from "../useToastMessage";

export const useCreateSetDocument = () => {
  const { notify } = useToastMessage(); // use the custom hook for toasts
  const [createSetDocumentLoading, setCreateSetDocumentLoading] = useState(false);
  const [createSetDocumentError, setCreateSetDocumentError] = useState(null);
  const [createSetDocumentSuccess, setCreateSetDocumentSuccess] = useState(null);

  const createSetDocument = async (setDocumentData) => {
    setCreateSetDocumentLoading(true);
    setCreateSetDocumentError(null);
    setCreateSetDocumentSuccess(null);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/admin/set-documents",
        setDocumentData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (response.status === 201) {
        setCreateSetDocumentSuccess(response.data.message);
      }
      return response.data;
    } catch (err) {
      let errorMessage = "An unexpected error occurred.";

      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            errorMessage = Object.values(err.response.data).join(", ");
            break;
          case 500:
            errorMessage = `Internal Server Error. ${err.response.data.message || ""}`;
            break;
          default:
            errorMessage = "An unexpected error occurred.";
        }
      } else {
        errorMessage = "Network error. Please check your connection.";
      }

      setCreateSetDocumentError(errorMessage);
    } finally {
      setCreateSetDocumentLoading(false);
    }
  };

  useEffect(() => {
    createSetDocumentError && notify("error", createSetDocumentError);

    createSetDocumentSuccess &&
      notify("success", createSetDocumentSuccess); 
    
  }, [createSetDocumentError, createSetDocumentSuccess]);

  return { createSetDocument, createSetDocumentLoading, createSetDocumentError, createSetDocumentSuccess };
};
