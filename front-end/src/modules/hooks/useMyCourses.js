import { useState, useEffect } from 'react'

export const useMyCourses = () => {
  
  const [isSuccess, setIsSuccess] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);

  const [ facultyCount , setfacultyCount ] = useState([]);
  const [ adminCount  ,  setAdminCount ] = useState([]);

  const [documentList, setDocumentList] = useState([]);

  const [listMember, setListMember] = useState([
    {
      id: '',
      title: '',
      description: ''
    }
  ])

  const getSubmittals = async () => {

    const resData = await fetch('http://127.0.0.1:8000/api/viewSubmittals', {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });

    const { facultySubmittals } = await resData.json();

    if (!resData.ok) {
      if (facultySubmittals.message) {
        alert(facultySubmittals.message);
        setIsSuccess(false);
      }
    }

    setDocumentList(facultySubmittals.map((docu) => (
      {
        folderId: docu.id,
        facultyId: docu.facultyId,
        courseCode: docu.documentLoad,
        courseDescription: docu.documentDescription,
        requiredFileName: docu.requiredFileName,
        document: docu.document ?? null,
        original_file_name: docu.original_file_name,
        createdBy: docu.createdBy,
        status: docu.remarks,
        dueDate: docu.dueDate,
        postedDate: docu.created_at
      }

    )))

    setListMember(facultySubmittals.map(list => (
      {
        id: list.id,
        title: list.documentLoad,
        description: list.documentDescription
      }
    )))

    setIsSuccess(true);

  }


  const submitDocument = async (formData) => {

    const form = new FormData();
    Object.keys(formData).forEach((keys) => {
      form.append(keys, formData[keys]);
    });


    const res = await fetch('http://127.0.0.1:8000/api/faculty/submitFacultyDocument', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: form
    });

    const data = await res.json();

    if (!res.ok) {
      const failed = JSON.stringify(data.message);
      alert(failed);
      setIsSuccess(false);

    } else {
      const success = JSON.stringify(data.message);
      alert(success);
      setIsSuccess(true);
    }

  }

  const resubmitFacultyDocument = async (formData) => {
    const form = new FormData();
    Object.keys(formData).forEach((keys) => {
      form.append(keys, formData[keys]);
    });

    const res = await fetch(`http://127.0.0.1:8000/api/faculty/resubmitFacultyDocument`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: form
    });

    const data = await res.json();

    if (!res.ok) {
      const failed = JSON.stringify(data.message);
      alert(failed);
      setIsUpdated(false);

    } else {
      const success = JSON.stringify(data.message);
      alert(success);
      setIsUpdated(true);
    }

  }

  
  const countSubmittals = async () => {
   
    const resCurrentlyLoggedIn = await fetch('http://127.0.0.1:8000/api/viewCurrentLoggedIn', {
       method: 'GET',
       headers: {
           'Accept': 'application/json',
           'Authorization': `Bearer ${localStorage.getItem('token')}`,
       }
     });

   const { data } = await resCurrentlyLoggedIn.json();

   if(!resCurrentlyLoggedIn.ok){
     alert(data.message);
   }

   const res = await fetch(`http://127.0.0.1:8000/api/countSubmittals/${data.id}` , {
     method: 'POST',
       headers:{
         'Accept' : 'application/json',
         'Content-Type' : 'application/json',
         'Authorization' : `Bearer ${localStorage.getItem('token')}`
       }
   });

   const { facultyCount , adminCount } = await res.json();


   setfacultyCount(facultyCount.map(faculty=>(
     {
       not_yet_submitted: faculty.not_yet_submitted,
       Resubmission: faculty.Resubmission,
       submitted: faculty.submitted,
       approved: faculty.approved,
       overall: faculty.overall
     }
   )))


   setAdminCount(adminCount.map(admin=>(
     {
       not_yet_submitted: admin.not_yet_submitted,
       Resubmission: admin.Resubmission,
       submitted: admin.submitted,
       approved: admin.approved,
       overall: admin.overall
     }
   )))

 }


  useEffect(() => {
    getSubmittals();
    countSubmittals();
  }, [])

  return { getSubmittals, documentList, setDocumentList, listMember, 
          submitDocument, isSuccess, resubmitFacultyDocument, isUpdated, 
          facultyCount , setfacultyCount, 
          adminCount  ,  setAdminCount  }
}