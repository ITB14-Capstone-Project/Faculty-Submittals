import { useState, useEffect } from "react";
import axios from "axios";
import { useToastMessage } from "../useToastMessage";

export const useAssignedDocuments = (course) => {
  const [assignedDocuments, setAssignedDocuments] = useState([]);
  const [assignedDocumentsLoading, setAssignedDocumentsLoading] =
    useState(false);
  const [assignedDocumentsError, setAssignedDocumentsError] = useState(null);

  const { notify } = useToastMessage()

    const fetchAssignedDocuments = async () => {
      setAssignedDocumentsLoading(true);
      try {
        const response = await axios.get(
          `http://127.0.0.1:8000/api/admin/assigned-documents?course=${course}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        );
        
        setAssignedDocuments(response.data.data); // Adjust based on API response structure
      } catch (err) {
        if (err.response) {
          switch (err.response.status) {
            case 400:
            case 422:
              setAssignedDocumentsError(Object.values(err.response.data.message));
              break;
            case 500:
              setAssignedDocumentsError('Internal Server Error. Please try again later. ' + err.response.data.message);
              break;
            default:
              setAssignedDocumentsError('An unexpected error occurred.');
          }
        } else {
          setAssignedDocumentsError('Network error. Please check your connection.');
        }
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
