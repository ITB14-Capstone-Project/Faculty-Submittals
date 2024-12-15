import { useState } from "react";
import axios from "axios";

export const useCreateDocument = () => {
  const [documentLoading, setDocumentLoading] = useState(false);
  const [documentError, setDocumentError] = useState(null);
  const [documentSuccess, setdocumentSuccess] = useState(null);

  const createDocument = async (documentData) => {
    setDocumentLoading(true);
    setDocumentError(null);
    setdocumentSuccess(null);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/documents`,
        documentData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (response.status === 201) {
        setdocumentSuccess(response.data.message);
      }

      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setDocumentError(Object.values(err.response.data.message).join(' And, '));
            break;
          case 500:
            setDocumentError('Internal Server Error. Please try again later. ' + err.response.data.message);
            break;
          default:
            setDocumentError('An unexpected error occurred.');
            break;
        }
      } else {
        setDocumentError('An error occurred while processing your request.');
      }
    } finally {
      setDocumentLoading(false);
    }
  };

  return { createDocument, documentLoading, documentError, documentSuccess, setDocumentError,
    setdocumentSuccess
  };
};
