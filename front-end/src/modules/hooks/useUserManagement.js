import { useState, useEffect } from 'react';
import sampleImage from '../images/boy-sample-image.png';

export const useUserManagement = () => {
    const [userList, setUserList] = useState([]);

    const getFaculties = async () => {
            const res = await fetch('http://127.0.0.1:8000/api/admin/viewUser', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                },
            });
      
            const { data } = await res.json(); 
    
            setUserList(data.map(user => ({
                id: user.id,
                image: sampleImage, 
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                sex: user.gender,
                civilStatus: user.civilStatus,
                nationality: user.nationality,
                religion: user.religion,
                dateOfBirth: user.dateofBirth,
                placeOfBirth: user.placeofBirth,
                residency: user.residency,
            })));
      
    };

    const createDetails = async (facultyUpdate, id) => {
            const res = await fetch(`http://127.0.0.1:8000/api/admin/createDetails/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                },
                body: JSON.stringify(facultyUpdate),
            });

            const data = await res.json();

            if (!res.ok) {
                const message = data.message;
                alert(message);
            } else if (data.message) {
                alert(data.message);
            }  
    };

    const deleteAccount = async (id) => {
      
            const res = await fetch(`http://127.0.0.1:8000/api/admin/deleteAccount/${id}`, {
                method: 'DELETE',
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                },
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.message);
            } else {

              if(data.message){
                alert(data.message);
              }
               
            }      
    };

    useEffect(() => {
        getFaculties();
    }, []);

    return { userList, setUserList, createDetails, deleteAccount };
};
