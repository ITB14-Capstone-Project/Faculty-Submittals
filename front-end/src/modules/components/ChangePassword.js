import React from 'react'
import ChangePasswordCSS  from '../styles/ChangePassword.module.css'

const ChangePassword = (props) => {

  const handleBackButton = () => {
    // alert(window.location.href = `${props.userType}/login`);
  }

  const handleSubmitChangePassword = (event) =>{
    event.PreventDefault();
  }
  return (
    <>   
      <div className={ChangePasswordCSS['change-password']}>
    
          <div className={ChangePasswordCSS['change-password-form']}> 
            <form onSubmit={handleSubmitChangePassword}>
            <input type='text' placeholder='Type your Id'/>
                <input type='password' placeholder='Type your old Password...'/>
                  <input type='password' placeholder='Type your new Password...'/>
                    <input type='password' placeholder='Re-type your new Password...'/>
                
                  <button 
                  type='submit' 
                  className={ChangePasswordCSS['submit-password']}
                  >Change Password</button>

              <button onClick={handleBackButton} className={ChangePasswordCSS['back-button']}>Back</button>
            </form> 
        </div>
      </div>
    </>
  )
}

export default ChangePassword
