import { useState } from "react";
import axios from "axios";

export const useCreateSetDocument = () => {
  const [createSetDocumentLoading, setCreateSetDocumentLoading] = useState(false);
  const [createSetDocumentError, setCreateSetDocumentError] = useState(null);

  const createSetDocument = async (setDocumentData) => {
    setCreateSetDocumentLoading(true);
    setCreateSetDocumentError(null);
    
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/admin/set-documents",
        setDocumentData
      );
      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setCreateSetDocumentError(Object.values(err.response.data));
            break;
          case 500:
            setCreateSetDocumentError('Internal Server Error. Please try again later. ' + err.response.data.message);
            break;
          default:
            setCreateSetDocumentError('An unexpected error occurred.');
        }
      } else {
        setCreateSetDocumentError('Network error. Please check your connection.');
      }
    } finally {
      setCreateSetDocumentLoading(false);
    }
  };

  return { createSetDocument, createSetDocumentLoading, createSetDocumentError };
};
