import { useState, useEffect } from "react";
import axios from "axios";

export const useFetchDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [fetchDocumentsLoading, setFetchDocumentsLoading] = useState(false);
  const [fetchDocumentsError, setFetchDocumentsError] = useState(null);

  const fetchDocuments = async () => {
    setFetchDocumentsLoading(true);

    try {
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/documents`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      setDocuments(response.data.data);
    } catch (err) {
      setFetchDocumentsError(err.message);
    } finally {
      setFetchDocumentsLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  return { documents, fetchDocumentsLoading, fetchDocumentsError, refetchDocuments: fetchDocuments };
};
