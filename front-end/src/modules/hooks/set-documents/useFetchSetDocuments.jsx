import { useState, useEffect } from "react";
import axios from "axios";

export const useFetchSetDocuments = (id) => {
  const [setDocuments, setSetDocuments] = useState([]);
  const [otherDocuments, setotherDocuments] = useState([]);
  const [documentsLoading, setDocumentsLoading] = useState(false);
  const [documentsError, setDocumentsError] = useState(null);

  const fetchSetDocuments = async () => {
    try {
      setDocumentsLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/set-documents`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      const response2 = await axios.get(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/other-submittals?user_id=${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      setSetDocuments(response.data.data);
      setotherDocuments(response2.data.data)
      
    } catch (err) {
      setDocumentsError(err.message);
    } finally {
      setDocumentsLoading(false);
    }
  };

  useEffect(() => {
    fetchSetDocuments();
  }, []);

  return { refetchSetDocuments: fetchSetDocuments, fetchSetDocuments, otherDocuments, setDocuments, documentsLoading, documentsError };
};
