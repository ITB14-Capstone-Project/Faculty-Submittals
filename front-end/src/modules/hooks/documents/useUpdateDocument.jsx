import { useState } from "react";
import axios from "axios";

export const useUpdateDocument = () => {
  const [loading, setLoading] = useState(false);
  const [UpdateDocumentSuccess, setUpdateDocumentSuccess] = useState(null);
  const [UpdateDocumentError, setUpdateDocumentError] = useState(null);

  const updateDocument = async (id, updatedData) => {
    setLoading(true);
    setUpdateDocumentSuccess(null)
    setUpdateDocumentError(null)

    try {
      const response = await axios.put(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/documents/${id}`,
        updatedData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
        if(response.status === 200){
          setUpdateDocumentSuccess(response.data.message)
        }
      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setUpdateDocumentError(err.response.data.message);
            break;
          case 500:
            setUpdateDocumentError('Internal Server Error. Please try again later. ');
            break;
          default:
            setUpdateDocumentError('An unexpected error occurred.');
        }
      } else {
        setUpdateDocumentError('Network error. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return { updateDocument, loading, 
           UpdateDocumentSuccess, setUpdateDocumentSuccess, 
           UpdateDocumentError, setUpdateDocumentError };
};
