import { useState, useEffect } from 'react'
import axios from 'axios';

export const useRemindtoSubmit = () => {
    
    const [remindLoading, setremindLoading] = useState(false);
    const [remindremindSuccess, setremindSuccess] = useState(null)
    const [remindError, setremindError] = useState(null);

    const remind = async (remind_to_submit_id) =>{
      if (remind_to_submit_id === undefined) return; 

        try{
            setremindLoading(true)
            setremindSuccess(null)
            setremindError(null)

            const response = await axios.post(`http://127.0.0.1:8000/api/admin/remind-to-submit/${remind_to_submit_id}`)

            return setremindSuccess(response.data.message)
        }catch(err){
            if (err.response) {
                switch (err.response.status) {
                  case 404:
                    setremindError(err.response.data.message)
                    break;
                    
                  case 500:
                    setremindError("Internal Server Error. Please try again later.")
                    break;
                  default:
                    setremindError("An unexpected error occurred.");
                }
              } else {
                setremindError("Network error. Please check your connection.");
              }
            } finally {
                setremindLoading(false);
            }
        }
    
        useEffect(()=>{
            remind()
         
           remindremindSuccess && alert(remindremindSuccess)
           remindError && alert(remindError)
           
        },[ remindremindSuccess, remindError ])

    return { remindToSubmit: remind, remindLoading , remindError, remindremindSuccess }
}
