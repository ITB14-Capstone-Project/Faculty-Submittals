

export const useManageAssignLoad = () =>{

    const assignLoad = async (  email , documentLoad  ) =>{
        const res = await fetch('http://127.0.0.1:8000/api/admin/assignedLoad' ,{
            method: 'POST', 
            headers:{
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }, 
        body:JSON.stringify({email , documentLoad} ),
        })
        const  data   = await res.json();

        switch(res.status){
            case 422:

                if(data.data.email){
                    const email = JSON.stringify(data.data.email);
                    alert(email.substring(2,email.length-2));
                }else if(data.data.documentLoad){
                    const documentLoad = JSON.stringify(data.data.documentLoad);
                    alert(documentLoad.substring(2, documentLoad.length-2));
                }else if(data.data.remarks){
                    const remarks = JSON.stringify(data.data.remarks);
                    alert(remarks.substring(2,remarks.length-2));
                }
                break;

            case 200:
                if(data.message){ 
                    const success = JSON.stringify(data.message);
                    alert(success.substring(1,success.length-1));
                }
                break;

                default:
                    if(data.message){
                        const message = JSON.stringify(data.message);
                        alert(message.substring(1,message.length-1));
                    }
                    break;
        }

         

       
    }

    return { assignLoad }
}