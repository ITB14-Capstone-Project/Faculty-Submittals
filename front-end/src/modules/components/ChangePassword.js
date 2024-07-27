import React from 'react'
import ChangePasswordCSS  from '../styles/ChangePassword.module.css'

const ChangePassword = () => {

  const handleBackButton = () => {

    if(localStorage.getItem('Role') === 'faculty')
    {
      window.location.href = 'dashboard';
    } else {
      window.location.href = 'dashboard';
    }
  }

  const handleSubmitChangePassword = (event) =>{
    event.PreventDefault();
  }
  return (
    <>   
      <div className={ChangePasswordCSS['change-password']}>
    
          <div className={ChangePasswordCSS['change-password-form']}> 
          {/* <form className={ChangePasswordCSS['form']}onSubmit={handleSubmitChangePassword}> */}
            <input type='text' placeholder='Type your Id'/>
                <input type='password' placeholder='Type your old Password...'/>
                  <input type='password' placeholder='Type your new Password...'/>
                    <input type='password' placeholder='Re-type your new Password...'/>
                
                  <button 
                  type='submit' 
                  className={ChangePasswordCSS['submit-password']}
                  >Change Password</button> 
            {/* </form>  */}

            <button onClick={handleBackButton} className={ChangePasswordCSS['back-button']}>Back</button>
        </div>
      </div>
    </>
  )
}

export default ChangePassword
