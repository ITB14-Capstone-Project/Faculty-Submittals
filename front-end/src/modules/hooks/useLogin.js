import { useState } from 'react'

export const useLogin =  () => {

  const [isAuthenticated , setIsAuthenticated] = useState(false);
  const [error, setError] = useState('');

  const login = async (username, password) => {
    const res = await fetch("http://127.0.0.1:8000/api/login", {
        method: 'POST',
         headers: {
            'Content-Type': 'application/json'
        }, 
        body:JSON.stringify({email: username, password: password, role: localStorage.getItem('Role')}),
    })

    const data = await res.json();

   if(!res.ok){
        if(data.message.email){
           setError(data.message.email);
            setIsAuthenticated(false);
            return;
        }else if(data.message){
            setError(data.message);
            setIsAuthenticated(false);
            return;
        }

   } else {
    
    setIsAuthenticated(true);
    localStorage.setItem('token' , data.token );
   }


    }
    return { login , isAuthenticated, error}
}





