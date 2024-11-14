import { useEffect, useState } from 'react';
import axios from 'axios';

export const useCreateUser = () => {
  const [createUserLoading, setCreateUserLoading] = useState(false);
  const [createUserError, setCreateUserError] = useState(null);

  const createUser = async (userData) => {
    setCreateUserLoading(true);
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/users', userData);
      return response.data;
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 400:
          case 422:
            setCreateUserError(err.response.data.message); 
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
  useEffect(()=>{
    createUserError && alert(createUserError)
  },[createUserError])

  return { createUser, createUserLoading, createUserError };
};
