import { useState , useEffect } from 'react'

export const useManageRepositorieList = () => {

    const [ assignLoad , setAssignLoad ] = useState([
        // {
        //     facultyId: '',
        //     facultyName: '',
        //     documentLoad: 'CCS113',
        //     document: '',
        //     documentDescription: '',
        //      remarks: ''
        // }
    ]); 

    const getFacultySubmittals = async () => {
        const res = await fetch('http://127.0.0.1:8000/api/viewSubmittals', {
            method: 'GET',
                headers:{
                    'Accept' : 'application/json',
                    'Authorization' : `Bearer ${localStorage.getItem('token')}`
                }
        });

        const { facultySubmittals  } = await res.json();

        console.log(facultySubmittals);

        setAssignLoad(facultySubmittals.map(value=>({
                 facultyId: value.facultyId,
                 facultyName: value.firstName + value.lastName,
                 documentLoad: value.documentLoad,
                 document: value.document,
                 documentDescription: value.documentDescription,
                 remarks: value.remarks
        })))
    }

    useEffect(()=>{
        getFacultySubmittals();
    },[ ])

    return{ assignLoad }
}