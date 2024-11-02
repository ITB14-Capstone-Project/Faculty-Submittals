import { useState, useEffect } from "react";
import axios from "axios";

export const useAssignedDocuments = (course) => {
  const [assignedDocuments, setAssignedDocuments] = useState([]);
  const [assignedDocumentsLoading, setAssignedDocumentsLoading] =
    useState(false);
  const [assignedDocumentsError, setAssignedDocumentsError] = useState(null);


    const fetchAssignedDocuments = async () => {
      setAssignedDocumentsLoading(true);
      try {
        const response = await axios.get(
          `http://127.0.0.1:8000/api/admin/assigned-documents?course=${course}`
        );
        setAssignedDocuments(response.data.data); // Adjust based on API response structure
      } catch (err) {
        setAssignedDocumentsError(err.message);
      } finally {
        setAssignedDocumentsLoading(false);
      }
    };
useEffect(() => {
    if (course) {
      fetchAssignedDocuments(); // Only call API if course is provided
    }
  }, [course]);

  return {
    assignedDocuments,
    assignedDocumentsLoading,
    assignedDocumentsError,
    refetchAssignedDocuments: fetchAssignedDocuments
  };
};
