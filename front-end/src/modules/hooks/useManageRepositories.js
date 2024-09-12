import { useEffect , useState } from 'react'

export const useManageRepositories = () => {

    const [ repositories ,  setRepositories ] = useState([]);

    const formatDate = (date) => {

        const getDate = new Date(date);

        const months = ['January' , 'February' , 'March' , 'April' , 'May' ,
                       'June' , 'July' , 'August' , 'September' , 'October' ,
                       'November' , 'December'];

        const year = getDate.getFullYear();
        const month = months[getDate.getMonth()]
        const day = getDate.getDate();
        const time = getDate.getUTCHours();
        const minutes = getDate.getUTCMinutes()

        return`${month} ${day} ${year} @ ${time}:${minutes}`
    }

    const getRepositories = async () =>{
        const res = await fetch('http://127.0.0.1:8000/api/admin/viewTeacherLoad',{
            method:'GET', 
            headers:{
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${localStorage.getItem('token')}`
            }
        });
        const  { data }   = await res.json();

        switch(res.status){
            case 200:        
                setRepositories(data.map(value=>(
                    { ...repositories,
                        folderName: value.documentLoad,
                        dateCreated: formatDate(value.created_at),
                        createdBy: value.createdBy
                    }
                )))
                break;

                default:
                    break;
        }

    }

  useEffect(()=>{
    getRepositories();
  },[])



    return{ repositories }
}