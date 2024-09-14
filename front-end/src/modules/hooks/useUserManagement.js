import { useState , useEffect } from 'react';

export const useUserManagement = () => {
    const [userList, setUserList] = useState([]);

    const [ isRegistered , setisRegistered] = useState(false);
    const [ isCreateDetails , setisCreateDetails] = useState(false);
    const [ isUpdateDetails , setisUpdateDetails] = useState(false);
    const [ isDeleteDetails, setisDeleteDetails] = useState(false);

    const getFaculties = async () => {
            const res = await fetch('http://127.0.0.1:8000/api/admin/viewAllFaculties', {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                },
            });
      
            const { data } = await res.json(); 
    
                setUserList(data.map(user => ({
                    id: user.id,
                    attachedImage: user.attachedImage, 
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    sex: user.gender,
                    role: user.role,
                    civilStatus: user.civilStatus,
                    nationality: user.nationality,
                    religion: user.religion,
                    dateofBirth: user.dateofBirth,
                    placeofBirth: user.placeofBirth,
                    residency: user.residency,
                })));
            return;
      
    };


    const register = async (formdata) => {
         const res = await fetch('register',{
            method: 'POST' , 
            headers:{
                'Content-Type' : 'application/json',
                'Authorization' : `Bearer ${localStorage.getItem('token')}`
            },  
            body: JSON.stringify({ 
                firstName: formdata.firstName,
                lastName: formdata.lastName ,
                gender: formdata.gender,
                email: formdata.email, 
                password: formdata.password,
                role: localStorage.getItem('Role') }),
         });
         const data = res.json();
         if (!res.ok) {
            const message = data.message;
            alert(message);
            setisRegistered(false);

        } else if (data.message) {
            alert(data.message);
            setisRegistered(true);
        }  
    }
     
    const createDetails = async (facultyUpdate) => {

        const formData = new FormData();
        Object.keys(facultyUpdate).forEach(key => {
            formData.append(key, facultyUpdate[key]);
        });

            const res = await fetch('http://127.0.0.1:8000/api/admin/createDetails', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                },
                body: formData,
            });

        const data = await res.json();

        switch(res.status){

            case 422:

            if(data.message.attachedImage){
                const attachedImage = JSON.stringify(data.message.attachedImage);
                const convert = attachedImage.substring(2, attachedImage.length-2);
                alert(convert);           
                setisCreateDetails(false);
                return;
            }
            if(data.message.firstName){
                const firstName = JSON.stringify(data.message.firstName);
                const convert = firstName.substring(2, firstName.length-2);
                alert(convert);
                setisCreateDetails(false);
                return;
            }
             else if(data.message.lastName){
                const lastName = JSON.stringify(data.message.lastName);
                const convert = lastName.substring(2, lastName.length-2);
                alert(convert);
                setisCreateDetails(false);
                return;
            }else if(data.message.gender){
                const gender = JSON.stringify(data.message.gender);
                const convert = gender.substring(2, gender.length-2);
                alert(convert);
                setisCreateDetails(false);
                return;
            }else if(data.message.email){
                const email = JSON.stringify(data.message.email);
                const convert = email.substring(2, email.length-2);
                alert(convert);
                setisCreateDetails(false);
                return;
            }else if(data.message.password){
                const password = JSON.stringify(data.message.password);
                const convert = password.substring(2, password.length-2);
                alert(convert);
                setisCreateDetails(false);
                return;
            }else if(data.message.role){
                const role = JSON.stringify(data.message.role);
                const convert = role.substring(2, role.length-2);
                alert(convert);
                setisCreateDetails(false);
                return;
            }else if(data.message.civilStatus){
                const civilStatus = JSON.stringify(data.message.civilStatus);
                const convert = civilStatus.substring(2, civilStatus.length-2);
                alert(convert);
                setisCreateDetails(false);
                return;
            }else if(data.message.nationality){
                const nationality = JSON.stringify(data.message.nationality);
                const convert = nationality.substring(2, nationality.length-2);
                alert(convert);
                setisCreateDetails(false);
                return;
            }else if(data.message.dateofBirth){
                const dateofBirth = JSON.stringify(data.message.dateofBirth);
                const convert = dateofBirth.substring(2, dateofBirth.length-2);
                alert(convert);
                setisCreateDetails(false);
                return;
            }else if(data.message.placeofBirth){
                const placeofBirth = JSON.stringify(data.message.placeofBirth);
                const convert = placeofBirth.substring(2, placeofBirth.length-2);
                alert(convert);
                setisCreateDetails(false);
                return;
            }else if(data.message.residency){
                const residency = JSON.stringify(data.message.residency);
                const convert = residency.substring(2, residency.length-2);
                alert(convert);
                setisCreateDetails(false);
                return;
            }else if(data.message.email) {
                alert(data.message);
                setisCreateDetails(false);
                return;
            } 
                break;

            case 201:
                if(data.message){
                    alert(data.message);
                    setisCreateDetails(true);
                }
                break;

            case 400:
                if(data.message){
                    alert(data.message);
                    setisCreateDetails(true);
                }
                break;

            case 500:
                if(data.message){
                    alert(data.message);
                    setisCreateDetails(true);
                }
                break;

                default:
                    break;
        } 
};


const updateDetails = async (facultyUpdate, id) => {
    const formData = new FormData();
    Object.keys(facultyUpdate).forEach(key => {
        formData.append(key, facultyUpdate[key]);
    });

    const res = await fetch(`http://127.0.0.1:8000/api/admin/updateDetails/${id}`, {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: formData,
    });
            const data = await res.json();

            if(res.ok){

                if(data.message){
                    alert(data.message);
                    setisUpdateDetails(true);

                    return;
                }
            }
                switch(res.status){
                    case 422:
                        if(data.message.attachedImage){
                            const attachedImage = JSON.stringify(data.message.attachedImage);
                            const convert = attachedImage.substring(2, attachedImage.length-2);
                            alert(convert);
                            setisUpdateDetails(false);

                            return;
                        } else if(data.message.firstName){
                            const firstName = JSON.stringify(data.message.firstName);
                            const convert = firstName.substring(2, firstName.length-2);
                            alert(convert);
                            setisUpdateDetails(false);
                            
                            return;
                        } else if(data.message.lastName){
                            const lastName = JSON.stringify(data.message.lastName);
                            const convert = lastName.substring(2, lastName.length-2);
                            alert(convert);
                            setisUpdateDetails(false);

                            return;
                        }else if(data.message.gender){
                            const gender = JSON.stringify(data.message.gender);
                            const convert = gender.substring(2, gender.length-2);
                            alert(convert);
                            setisUpdateDetails(false);

                            return;
                        }else if(data.message.email){
                            const email = JSON.stringify(data.message.email);
                            const convert = email.substring(2, email.length-2);
                            alert(convert);
                            setisUpdateDetails(false);
                            
                            return;
                        }else if(data.message.password){
                            const password = JSON.stringify(data.message.password);
                            const convert = password.substring(2, password.length-2);
                            alert(convert);
                            setisUpdateDetails(false);

                            return;
                        }else if(data.message.role){
                            const role = JSON.stringify(data.message.role);
                            const convert = role.substring(2, role.length-2);
                            alert(convert);
                            setisUpdateDetails(false);

                            return;
                        }else if(data.message.civilStatus){
                            const civilStatus = JSON.stringify(data.message.civilStatus);
                            const convert = civilStatus.substring(2, civilStatus.length-2);
                            alert(convert);
                            setisUpdateDetails(false);

                            return;
                        }else if(data.message.nationality){
                            const nationality = JSON.stringify(data.message.nationality);
                            const convert = nationality.substring(2, nationality.length-2);
                            alert(convert);
                            setisUpdateDetails(false);

                            return;
                        }else if(data.message.dateofBirth){
                            const dateofBirth = JSON.stringify(data.message.dateofBirth);
                            const convert = dateofBirth.substring(2, dateofBirth.length-2);
                            alert(convert);
                            setisUpdateDetails(false);

                            return;
                        }else if(data.message.placeofBirth){
                            const placeofBirth = JSON.stringify(data.message.placeofBirth);
                            const convert = placeofBirth.substring(2, placeofBirth.length-2);
                            alert(convert);
                            setisUpdateDetails(false);

                            return;
                        }else if(data.message.residency){
                            const residency = JSON.stringify(data.message.residency);
                            const convert = residency.substring(2, residency.length-2);
                            alert(convert);
                            setisUpdateDetails(false);

                            return;
                        }
                        break;
                        
                        case 500: 
                        if(data.message){
                            alert(data.message);
                            setisUpdateDetails(false);
                        }
                        break;

                        default: 
                        if(data.message){
                            alert(data.message);
                            setisUpdateDetails(false);
                            
                        }
                            break;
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
                setisDeleteDetails(false);

            } else {

              if(data.message){
                alert(data.message);
                setisDeleteDetails(true);
              }
               
            }      
    };
    useEffect(()=>{
        getFaculties();
    }, [ isRegistered, isCreateDetails , isDeleteDetails , isUpdateDetails ]);
 
    return { userList, setUserList, createDetails, updateDetails, register, deleteAccount, 
        
    };
};
