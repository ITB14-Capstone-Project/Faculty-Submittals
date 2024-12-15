import { useState } from "react";
import axios from "axios";

export const useDeleteDocument = () => {
  const [loading, setLoading] = useState(false);
  const [deleteDocumentSuccess, setdeleteDocumentSuccess] = useState(null);
  const [deleteDocumentError, setdeleteDocumentError] = useState(null);

  const deleteDocument = async (id) => {
    setLoading(true);
    setdeleteDocumentSuccess(null)

    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/documents/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
        if(response.status === 200){
          setdeleteDocumentSuccess(response.data.message)
        }
      return response.data;
    } catch (err) {
      setdeleteDocumentError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { deleteDocument, loading, deleteDocumentSuccess, setdeleteDocumentSuccess,
           deleteDocumentError, setdeleteDocumentError };
};
