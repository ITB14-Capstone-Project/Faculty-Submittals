import { useState , useEffect } from 'react'

export const useManageTeacherLoad = () =>{

    
    const FormatDate = (date) =>{
    
    const getDate = new Date(date);

    const formatDate = getDate.toDateString();
    
    return `${formatDate}`
  }

  const [TeacherLoad , setTeacherLoad ] = useState([]);

  const [ successCreated, setsuccessCreated ] = useState(false);
  const [ successDeleted , setsucessDeleted ] = useState(false);
 
    const getTeacherLoad = async  () => {
        const res = await fetch('http://127.0.0.1:8000/api/admin/viewTeacherLoad' ,{
            method: 'GET',
            headers:{
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${localStorage.getItem('token')}`
            }
        });

        const { data }  = await res.json();
        
        if(res.ok){ 
           setTeacherLoad(data.map(obj=>(obj)))
        }
       

    }

    const createTeacherLoad = async  (handleInputChange) => {
        const res = await fetch('http://127.0.0.1:8000/api/admin/createTeacherLoad' ,{
            method: 'POST',
            headers:{
                'Content-Type' : 'application/json',
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${localStorage.getItem('token')}`
            },
            body:JSON.stringify(handleInputChange)
        });

        const  data  = await res.json();
        
        switch(res.status){
            case 400:
                if(data.message){
                    alert(data.message);
                    setsuccessCreated(false);
                }
                break;
            case 201:
                if(data.message){
                    const message = JSON.stringify(data.message);
                    alert(message.substring(1, message.length-1));
                    setsuccessCreated(true);
                }
                break;
                
                case 422:
                if(data.message.documentLoad){
                    const documentLoad = JSON.stringify(data.message.documentLoad);
                    alert(documentLoad.substring(2, documentLoad.length-2));
                }else if(data.message.fileFormat){
                    const fileFormat = JSON.stringify(data.message.fileFormat);
                    alert(fileFormat.substring(2, fileFormat.length-2));
                }else if(data.message.requiredFileName){
                    const requiredFileName = JSON.stringify(data.message.requiredFileName);
                    alert(requiredFileName.substring(2, requiredFileName.length-2));
                }else if(data.message.dueDate){
                    const dueDate = JSON.stringify(data.message.dueDate);
                    alert(dueDate.substring(2, dueDate.length-2));
                }else if(data.message.createdBy){
                    const createdBy = JSON.stringify(data.message.createdBy);
                    alert(createdBy.substring(2, createdBy.length-2));
                } else {
                    if(data.message){
                        alert(data.message);
                    }
                }
                setsuccessCreated(false);
                break;

            case 404: 
                if(data.message){
                    const message = JSON.stringify(data.message);
                    alert(message);
                }
                setsuccessCreated(false);
                break;
                
            default:
                setsuccessCreated(false);
                break;
        }
       

    }



    const deleteTeacherLoad = async  (id) => {
        const res = await fetch(`http://127.0.0.1:8000/api/admin/deleteTeacherLoad/${id}` ,{
            method: 'DELETE',
            headers:{
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${localStorage.getItem('token')}`
            }
        });

        const data = await res.json();
  

        if(!res.ok){
            if(data.message){
                const message = JSON.stringify(data.message);
                alert(message.substring(1,message.length-1));
            }
            setsucessDeleted(false);
        } else {
            if(data.message){
                const message = JSON.stringify(data.message);
                alert(message.substring(1,message.length-1));
            }
            setsucessDeleted(true);
        }     
    }

    useEffect(()=>{ 
        getTeacherLoad(); 
    },[successCreated , successDeleted ])

    return { TeacherLoad, setTeacherLoad , FormatDate , deleteTeacherLoad, createTeacherLoad,
            successCreated, successDeleted   
           }
}