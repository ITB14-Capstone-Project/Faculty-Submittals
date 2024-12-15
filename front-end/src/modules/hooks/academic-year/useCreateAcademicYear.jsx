import { useState } from "react";

import axios from "axios";

export const useCreateAcademicYear = () => {

    const [createAcademicYearLoading, setcreateAcademicYearLoading] = useState(false);
    const [createAcademicYearError, setcreateAcademicYearError] = useState(null);
    const [createAcademicYearSuccess, setcreateAcademicYearSuccess] = useState(null);
  
    const createAcademicYear = async (data) => {
      setcreateAcademicYearLoading(true);
      setcreateAcademicYearError(null);
      setcreateAcademicYearSuccess(null);
  
      try {
        const response = await axios.post(
          `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/academic-year`,
          data, 
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        );
        if(response.status === 201){
          setcreateAcademicYearSuccess(response.data.message);  
        }

      } catch (err) {
        if (err.response) {
          switch (err.response.status) {
            case 400:
              setcreateAcademicYearError(err.response.data.error);
              break;
            case 422:
                setcreateAcademicYearError(Object.values(err.response.data.error).join(' And, '));
              break;
            case 500:
                setcreateAcademicYearError('Internal Server Error. Please try again later. ' + err.response.data.error);
              break;
            default:
                setcreateAcademicYearError('An unexpected error occurred.');
              break;
          }
        } else {
            setcreateAcademicYearError('Network error or server is down');
        }
      } finally {
        setcreateAcademicYearLoading(false);
      }
    };


    return{ createAcademicYear, createAcademicYearLoading, createAcademicYearError, createAcademicYearSuccess}
}
