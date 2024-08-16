import { useState } from 'react'

export const useChangePassword = () => {

    const[ id, setId ] = useState('');

    const [newPassword, setNewPassword] = useState('');
    const [typedNewPassword, setTypedNewPassword] = useState('');

    const handleChangePassword = async () =>{
        const initializedPassword = newPassword ? newPassword : '';
        const res = await fetch(`http://127.0.0.1:8000/api/admin/changePassword/${id || 0}` , {
            method: 'PUT', 
                headers:{
                    'Content-Type' : 'application/json',
                    'Accept' : 'application/json',
                    'Authorization' : `Bearer ${localStorage.getItem('token')}`, 
                },
                body: JSON.stringify({ password: initializedPassword }),
        });         

        const data = await res.json();

        
        if(data.message === 'Unauthenticated.'){
            if(data.message){
                alert(data.message);
                return;
            }  
        }
        if(res.status === 422){
            if(data.message){
                const unprocessable = JSON.stringify(data.message);
                const convert = unprocessable.substring(14, unprocessable.length-3);
                alert(convert);
                return;
            }     
        } else if(res.status === 404){

                alert(data.message);
                return;
        
        } else if(res.status === 201) {
            if(data.message){
                alert(data.message);
            }   
        }  
    }

    return { handleChangePassword, setId, newPassword, setNewPassword, typedNewPassword, setTypedNewPassword }
}