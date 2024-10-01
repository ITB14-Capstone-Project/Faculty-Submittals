import { useState } from "react";
import axios from "axios";

export const useCreateDocument = () => {
  const [documentLoading, setDocumentLoading] = useState(false);
  const [documentError, setDocumentError] = useState(null);

  const createDocument = async (documentData) => {
    setDocumentLoading(true);
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/admin/documents",
        documentData
      );
      return response.data;
    } catch (err) {
      setDocumentError(err.message);
    } finally {
      setDocumentLoading(false);
    }
  };

  return { createDocument, documentLoading, documentError };
};
