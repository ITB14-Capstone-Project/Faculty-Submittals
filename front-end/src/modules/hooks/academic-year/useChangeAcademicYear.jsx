import { useState } from "react";

import axios from "axios";

export const useChangeAcademicYear = () => {

    const [changeAcademicYearLoading, setchangeAcademicYearLoading] = useState(false);
    const [changeAcademicYearError, setchangeAcademicYearError] = useState(null);
    const [changeAcademicYearSuccess, setchangeAcademicYearSuccess] = useState(null);
  
    const changeAcademicYear = async (id) => {
       setchangeAcademicYearLoading(true);
       setchangeAcademicYearError(null);
       setchangeAcademicYearSuccess(null);
  
      try {
        const response = await axios.put(
          `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/change-academic-year/${id}`,{},
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        );
        if(response.status === 200){
            setchangeAcademicYearSuccess(response.data.message);  
        }

      } catch (err) {
        if (err.response) {
          switch (err.response.status) {
            case 400:
                setchangeAcademicYearError(err.response.data.error);
              break;
            case 500:
                setchangeAcademicYearError('Internal Server Error. Please try again later. ' + console.log(err.response.data.error));
              break;
            default:
                setchangeAcademicYearError('An unexpected error occurred.');
              break;
          }
        } else {
            setchangeAcademicYearError('Network error or server is down');
        }
      } finally {
        setchangeAcademicYearLoading(false);
      }
    };


    return{ changeAcademicYear, changeAcademicYearLoading, changeAcademicYearError, changeAcademicYearSuccess}
}
