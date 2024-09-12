import { useState , useEffect } from 'react'

export const useFacultyMemberList = () =>{

    const [ documentList , setDocumentList ] = useState([]);

    const [ isApproved , setisApproved ] = useState(false);
    const [ isResubmit, setisResubmit ] = useState(false);

    const getDocument = async  () =>{
        const resData = await fetch('http://127.0.0.1:8000/api/viewSubmittals' , {
            method: 'GET',
            headers:{
                'Accept': 'application/json',
                'Authorization':`Bearer ${localStorage.getItem('token')}`
            }
        });

        const { facultySubmittals } = await resData.json();

        setDocumentList(facultySubmittals.map(submittals =>(
            {
                id: submittals.id,
                facultyId: submittals.facultyId,
                facultyName: submittals.firstName + submittals.lastName,  
                document:submittals.document,
                remarks:submittals.remarks,
            }
        )));

    }


    const approveDocument = async (remarks , id) =>{

        const res = await fetch(`http://127.0.0.1:8000/api/admin/approveDocument/${id}`,{
            method: 'POST', 
                headers:{
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`        
                },
                body: JSON.stringify({remarks}),
        }); 

        const data = await res.json();

        switch(res.status){
            case 200:
                if(data.message.remarks){
                    const remarks = JSON.stringify(data.message.remarks);
                    alert(remarks.substring(2, remarks.length-2));
                }
                setisApproved(true);
                break;

            case 422:
                if(data.message.remarks){
                    const remarks = JSON.stringify(data.message.remarks);
                    alert(remarks.substring(2, remarks.length-2));
                }
                setisApproved(false);

                break;

            default:
                if(data.message){
                    const message = JSON.stringify(data.message);
                    alert(message.substring(1, message.length-1));
                }
                setisApproved(false);
                break;
        }
    }

    const resubmitData = async (remarks , id) =>{

        const res = await fetch(`http://127.0.0.1:8000/api/admin/resubmissionDocument/${id}`,{
            method: 'POST', 
                headers:{
                    'Content-Type': 'application/json   ',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`        
                },
                body: JSON.stringify({remarks}),
        }); 

        const data = await res.json();


        switch(res.status){
            case 200:
                if(data.message.remarks){
                    const remarks = JSON.stringify(data.message.remarks);
                    alert(remarks.substring(2, remarks.length-2));
                }
                setisResubmit(true);

                break;
            case 422:
                if(data.message.remarks){
                    const remarks = JSON.stringify(data.message.remarks);
                    alert(remarks.substring(2, remarks.length-2));
                }
                setisResubmit(false);

                break;

            default:
                if(data.message){
                    const message = JSON.stringify(data.message);
                    alert(message.substring(1, message.length-1));
                }
                setisResubmit(false);
                
                break;
        }
    }



    useEffect(()=>{
        getDocument();
    },[ isApproved , isResubmit ])

    return{ documentList , setDocumentList , approveDocument , resubmitData, 
            isApproved , isResubmit 
          }
}