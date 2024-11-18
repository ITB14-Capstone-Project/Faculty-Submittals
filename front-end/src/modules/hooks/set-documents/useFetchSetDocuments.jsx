import { useState, useEffect } from "react";
import axios from "axios";

export const useFetchSetDocuments = () => {
  const [setDocuments, setSetDocuments] = useState([]);
  const [documentsLoading, setDocumentsLoading] = useState(false);
  const [documentsError, setDocumentsError] = useState(null);

  const fetchSetDocuments = async () => {
    try {
      setDocumentsLoading(true);
      const response = await axios.get(
        "http://127.0.0.1:8000/api/admin/set-documents"
      );
      setSetDocuments(response.data.data);
    } catch (err) {
      setDocumentsError(err.message);
    } finally {
      setDocumentsLoading(false);
    }
  };

  useEffect(() => {
    fetchSetDocuments();
  }, []);

  return { setDocuments, documentsLoading, documentsError };
};
