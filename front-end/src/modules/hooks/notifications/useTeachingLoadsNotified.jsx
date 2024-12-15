import { useState, useEffect } from "react";
import axios from "axios";

export const useTeachingLoadsNotified = () => {
    const [notificationLoading, setnotificationLoading] = useState(false);
    const [notificationError, setnotificationError] = useState(null);

    const notified = async ( teaching_loads_id  ) =>{
      if (teaching_loads_id === undefined) return; 
        try{
            setnotificationLoading(true)

               response = await axios.post(`${import.meta.env.VITE_APP_BACKEND_URL}/api/faculty/teaching-loads-notified/${teaching_loads_id}`, {},
                {
                  headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                  }
                })

            return response.data
        }catch(err){
            if (err.response) {
                switch (err.response.status) {
                  case 400:
                  case 422:
                    setnotificationError(Object.values(err.response.data.errors).join(", "));
                    break;
                  case 500:
                    setnotificationError("Internal Server Error. Please try again later.");
                    break;
                  default:
                    setnotificationError("An unexpected error occurred.");
                }
              } else {
                setnotificationError("Network error. Please check your connection.");
              }
            } finally {
                setnotificationLoading(false);
            }
        }
    
        useEffect(()=>{
            notified()
        },[])

    return { teachingLoadsNotified: notified, notificationLoading , notificationError }
    
}