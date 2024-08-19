import { useState } from 'react'

export const useChangePassword = () => {

    const [id, setId ] = useState('');
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [typedNewPassword, setTypedNewPassword] = useState('');

    const handleChangePassword = async () =>{    
        const res = await fetch(`http://127.0.0.1:8000/api/changePassword/${id}` , {
            method: 'PUT', 
                headers:{
                    'Content-Type' : 'application/json',
                    'Accept' : 'application/json',
                    'Authorization' : `Bearer ${localStorage.getItem('token')}`, 
                },
                body: JSON.stringify({ 
                      currentPassword: currentPassword , 
                      inputNewPassword: newPassword ,
                      reTypeNewPassword: typedNewPassword ,
                }),
        });         

        const data = await res.json();

             
        if(data.message === 'Unauthenticated.'){
            if(data.message){
                alert(data.message);
                return;
            }  
        }

         switch(res.status){
            case 404:
                alert(data.message);
                break;
            case 422:
                if(data.message.currentPassword){
                    const currentPassword = JSON.stringify(data.message.currentPassword);
                    alert(currentPassword.substring(2, currentPassword.length-2));
                    return;
                } else if(data.message.inputNewPassword){
                    const inputNewPassword = JSON.stringify(data.message.inputNewPassword);
                    alert(inputNewPassword.substring(2, inputNewPassword.length-2));
                    return;
                } else if(data.message.reTypeNewPassword){
                    const reTypeNewPassword = JSON.stringify(data.message.reTypeNewPassword);
                    alert(reTypeNewPassword.substring(2, reTypeNewPassword.length-2));
                    return;
                }
                break;
            case 400:
                if(data.message){
                    const incorrectCurrentPassword = JSON.stringify(data.message);
                    alert(incorrectCurrentPassword.substring(1, incorrectCurrentPassword.length-1));
                    return;
                }
                break;

            case 201:
                alert(data.message);
                break;

            default: 
                return '';
            
           
        }    
    }

    return { handleChangePassword, setId, setCurrentPassword , setNewPassword, setTypedNewPassword }
}