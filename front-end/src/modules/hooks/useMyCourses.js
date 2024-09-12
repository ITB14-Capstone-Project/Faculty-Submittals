import { useState , useEffect } from 'react'

export const useMyCourses = () =>{
    const [ isSuccess, setIsSuccess ] = useState(false);

    const [ documentList , setDocumentList ] = useState([
        {
                folderId: '',
                facultyId: '',
                courseCode:'',
                courseDescription:'',
                requiredFileName:'',
                document: null,
                createdBy:'',
                status:'',
                dueDate:'',
                postedDate:'',
        }

    ]);

    const [ listMember , setListMember ] = useState([
        {
          id: '', 
          title: '', 
          description: ''
        }
      ])

    const getSubmittals = async () => {
     
        const resData = await fetch('http://127.0.0.1:8000/api/viewSubmittals', {
            method: 'GET',
                headers:{
                    'Accept' : 'application/json',
                    'Authorization' : `Bearer ${localStorage.getItem('token')}`
                }
        });
        
        const { facultySubmittals }  = await resData.json();

    if(!resData.ok){
            if(facultySubmittals.message){
                alert(facultySubmittals.message);
            }
    }

      setDocumentList(facultySubmittals.map((docu)=>(
        {
                folderId: docu.id,
                facultyId:docu.facultyId,
                courseCode: docu.documentLoad,
                courseDescription: docu.documentDescription,
                requiredFileName:docu.requiredFileName,
                document: docu.document ?? null,
                createdBy:docu.createdBy,
                status:docu.remarks,
                dueDate:docu.dueDate,
                postedDate: docu.created_at
        }
        
      )))

      setListMember(facultySubmittals.map(list=>(
        {
            id: list.id, 
            title: list.documentLoad, 
            description: list.documentDescription
        }
      )))

    }


    const submitDocument = async (formData) => {

        const form = new FormData();
        Object.keys(formData).forEach((keys)=>{
          form.append(keys , formData[keys]);
        });
     

        const res = await fetch('http://127.0.0.1:8000/api/faculty/submitFacultyDocument', {
          method:'POST',
            headers:{
              'Accept' : 'application/json',
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body:form
        });

        const message = await res.json();

        if(!res.ok){
          const failed = JSON.stringify(message);  
          alert(failed);
          setIsSuccess(false);
          
        } else {
          const success = JSON.stringify(message);  
          alert(success);
          setIsSuccess(true);
        } 

    }



  

    useEffect(()=>{
        getSubmittals();
    },[ isSuccess ])

    return{ getSubmittals , documentList, setDocumentList, listMember, submitDocument, isSuccess }
}