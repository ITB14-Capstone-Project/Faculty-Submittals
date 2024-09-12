import { useState , useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export const useFacultyMember = () => {

    const navigate =  useNavigate();

    const handleViewDocument = (facultyId) =>{

        localStorage.setItem('FacultMemberList' , facultyId);
        navigate('/admin/faculty-member-list') ;
    };
   
    const [ listMember , setListMember ] = useState([]);
    
    const getFacultyMember = async () => {
        const res = await fetch('http://127.0.0.1:8000/api/admin/viewAllFaculties', {
            method: 'GET' ,
                headers:{
                    'Accept' : 'application/json',
                    'Authorization' : `Bearer ${localStorage.getItem('token')}`
                }
        });
        const { data } = await res.json();
        
        setListMember(data.map(value=>({
            facultyId: value.id,
            title: `${value.firstName} ${value.lastName}`, 
        })))

    }

    useEffect(()=>{
        getFacultyMember(); 
    },[ ])



    return{ listMember , handleViewDocument }
}