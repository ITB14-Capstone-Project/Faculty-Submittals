import { useState } from 'react';
import axios from 'axios';

export const useCreateUser = () => {
  const [createUserLoading, setCreateUserLoading] = useState(false);
  const [createUserError, setCreateUserError] = useState(null);

  const createUser = async (userData) => {
    console.log('sa api', userData);
    setCreateUserLoading(true);
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/users', userData);
      return response.data;
    } catch (err) {
      setCreateUserError(err.message);
    } finally {
      setCreateUserLoading(false);
    }
  };

  return { createUser, createUserLoading, createUserError };
};
