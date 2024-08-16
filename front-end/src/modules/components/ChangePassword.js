
import ChangePasswordCSS  from '../styles/ChangePassword.module.css'
import { useChangePassword } from '../hooks/useChangePassword'

const ChangePassword = () => {
  const{ handleChangePassword, setId, newPassword, setNewPassword, typedNewPassword, setTypedNewPassword  } = useChangePassword();

  const handleBackButton = () => {
      window.location.href = 'dashboard';
  }

const handleId = (event) => {
      setId(event.target.value);  
}

const handlePassword = (event) => {
    setNewPassword(event.target.value);
}

const handleTypedPassword = (event) => {
  setTypedNewPassword(event.target.value);
}

  const handleSubmitChangePassword = async () =>{

    if(newPassword === typedNewPassword){
          await handleChangePassword(); 
    } else {
          alert('password does not match!');
    }
  }
  return (
    <>   
      <div className={ChangePasswordCSS['change-password']}>
    
          <div className={ChangePasswordCSS['change-password-form']}> 
            <input type='text' onChange={(event)=>handleId(event)} placeholder='Type your Id'/>
            <input type='password' onChange={(event)=>handlePassword(event)} placeholder='Type your new Password...'/>
            <input type='password' onChange={(event)=>handleTypedPassword(event)} placeholder='Re-type your new Password...'/>
                
            <button 
            className={ChangePasswordCSS['submit-password']} 
            onClick={handleSubmitChangePassword} 
            >Change Password</button> 

          <button onClick={handleBackButton} className={ChangePasswordCSS['back-button']}>Back</button>
        </div>
      </div>
    </>
  )
}

export default ChangePassword
