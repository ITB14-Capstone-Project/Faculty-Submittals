import { useEffect, useState } from 'react';

export const useCurrentLoggedIn = () => {
    const [userProfile, setUserProfile] = useState([
        {
            image: null,
            number: '',
            gender: '',
            currentUsername: '',
            civilStatus: '',
            nationality: '',
            religion: '',
            dateofBirth: '',
            placeofBirth: '',
            residency: '',
        }
    ]);

    const getUserProfile = async () => {
        const res = await fetch('http://127.0.0.1:8000/api/viewCurrentLoggedIn', {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
            }
        });

        let  {data}  = await res.json();

        if(res.ok){
            setUserProfile(
                {   
                    image: data.attachedImage,
                    number: data.id,
                    gender: data.gender,
                    currentUsername: data.firstName + ' ' + data.lastName,
                    civilStatus: data.civilStatus,
                    nationality: data.nationality,
                    religion: data.religion,
                    dateofBirth: data.dateofBirth,
                    placeofBirth: data.placeofBirth,
                    residency: data.residency,
                }
            )
        } 
        return;
               
    };

    useEffect(() => {
        getUserProfile();
    }, [userProfile]);

    return { userProfile };
};
