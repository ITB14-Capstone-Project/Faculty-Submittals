import { useState } from 'react';
import axios from 'axios';

export const useCreateUser = () => {
  const [createUserLoading, setCreateUserLoading] = useState(false);
  const [createUserError, setCreateUserError] = useState(null);
  const [createUserSuccess, setCreateUserSuccess] = useState(null)

  const createUser = async (userData) => {
    setCreateUserLoading(true);
    setCreateUserError(null)
    setCreateUserSuccess(null)

    try {
      const response = await axios.post(`${import.meta.env.VITE_APP_BACKEND_URL}/api/users`, userData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });

        if(response.status === 201){
          setCreateUserSuccess(response.data.message)
        }
      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setCreateUserError(String(
                err.response.data.message.firstname ||
                err.response.data.message.lastname ||
                err.response.data.message.middlename || 
                err.response.data.message.gender || 
                err.response.data.message.email || 
                err.response.data.message.password || 
                err.response.data.message.department 
            )); 

            break;
          case 500:
            setCreateUserError('Internal Server Error. Please try again later.');
            break;
          default:
            setCreateUserError('An unexpected error occurred.');
        }
      } else {
        setCreateUserError('Network error. Please check your connection.');
      }
    } finally {
      setCreateUserLoading(false);
    }
  };

  return { createUser, createUserLoading, createUserError, createUserSuccess, setCreateUserSuccess };
};
