export const useForgotPassword = () =>{

    const handleForgotPassword = async ( currentPassword, newPassword, typedPassword , id) => {
        const res = await fetch(`http://127.0.0.1:8000/api/forgotPassword/${id}` , {
            method: 'PUT', 
                headers: {
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${localStorage.getItem('token')}`
                },
                body:JSON.stringify(
                    {currentPassword: currentPassword , 
                        inputNewPassword: newPassword ,
                        reTypeNewPassword: typedPassword}),
        });

        const data = await res.json();

      switch(res.status){

        case 404: 

            const notFound = JSON.stringify(data.message);
            alert(notFound.substring(1, notFound.length-1));
            break;

        case 422:

            if(data.message.currentPassword){
                const currentPassword = JSON.stringify(data.message.currentPassword);
                alert(currentPassword.substring(2, currentPassword.length-2));
                return;
            }
            else if(data.message.inputNewPassword){
                const inputNewPassword = JSON.stringify(data.message.inputNewPassword);
                alert(inputNewPassword.substring(2, inputNewPassword.length-2));
                return;
            }
            else if(data.message.reTypeNewPassword){
                const reTypeNewPassword = JSON.stringify(data.message.reTypeNewPassword);
                alert(reTypeNewPassword.substring(2, reTypeNewPassword.length-2));
                return;
            }
            break;

         case 400:
            const invalidData = JSON.stringify(data.message);
            alert(invalidData.substring(1, invalidData.length-1));
            break;

         default :
            if(res.status === 200){
                alert(data.message);
                return;
            }
            break;   
    }
    
   
    }
    return{ handleForgotPassword }
}
 
