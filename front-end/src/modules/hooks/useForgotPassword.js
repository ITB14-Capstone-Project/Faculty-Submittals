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

      /*---subject to change pa

      if(!res.ok){
            const sampleMessage = JSON.stringify(data);
            alert(sampleMessage);
            return;
      }
    */
   
    }
    return{ handleForgotPassword }
}
 
