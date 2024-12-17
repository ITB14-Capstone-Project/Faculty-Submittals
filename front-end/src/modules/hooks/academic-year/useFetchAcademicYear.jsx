import { useState, useEffect } from "react"; 
import axios from "axios";

export const useFetchAcademicYear = () => {

    const [academicYear, setacademicYear ] = useState([])
    const [currentAcademicYear, setcurrentAcademicYear ] = useState([])
    const [fetchAcademicYearLoading, setfetchAcademicYearLoading] = useState(false);
    const [fetchAcademicYearError, setfetchAcademicYearError] = useState(null);
  
    const fetchAcademicYear = async () => {
      
      setfetchAcademicYearLoading(true);
      setfetchAcademicYearError(null);
  
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/academic-year`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        );
      
        setacademicYear(response.data.data) 

        const response2 = await axios.get(
          `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/current-academic-year`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        );

        setcurrentAcademicYear(response2.data.data)
        return

      } catch (err) {
        if (err.response) {
          switch (err.response.status) {
            case 400:
            case 422:
                setfetchAcademicYearError(Object.values(err.response.data.data).join(' And, '));
              break;
            case 500:
                setfetchAcademicYearError('Internal Server Error. Please try again later. ' + err.response.data.message);
              break;
            default:
                setfetchAcademicYearError('An unexpected error occurred.');
              break;
          }
        } else {
            setfetchAcademicYearError('Network error or server is down');
        }
      } finally {
        setfetchAcademicYearLoading(false);
      }
    };

    useEffect(()=>{
      fetchAcademicYear()
    },[])

    return{ refetchAcademicYear: fetchAcademicYear, academicYear, currentAcademicYear, fetchAcademicYear, fetchAcademicYearLoading, fetchAcademicYearError}
}
