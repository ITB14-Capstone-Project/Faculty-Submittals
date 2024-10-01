import { useState } from "react";
import axios from "axios";

export const useCreateSetDocument = () => {
  const [createSetDocumentLoading, setCreateSetDocumentLoading] = useState(false);
  const [createSetDocumentError, setCreateSetDocumentError] = useState(null);

  const createSetDocument = async (setDocumentData) => {
    setCreateSetDocumentLoading(true);
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/admin/set-documents",
        setDocumentData
      );
      return response.data;
    } catch (err) {
      setCreateSetDocumentError(err.message);
    } finally {
      setCreateSetDocumentLoading(false);
    }
  };

  return { createSetDocument, createSetDocumentLoading, createSetDocumentError };
};
