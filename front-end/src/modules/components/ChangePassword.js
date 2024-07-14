import React from 'react'
import '../styles/ChangePassword.css'

const ChangePassword = () => {
  const handleSubmitChangePassword = (event) =>{
    event.PreventDefault();
  }
  return (
    <>   
      <div className='change-password'>
    
          <div className='change-password-form'> 
            <form onSubmit={handleSubmitChangePassword}>
            <input type='text' placeholder='Type your Id'/>
                <input type='password' placeholder='Type your old Password...'/>
                  <input type='password' placeholder='Type your new Password...'/>
                    <input type='password' placeholder='Re-type your new Password...'/>
                
                  <button 
                  type='submit' 
                  className='submit-password'
                  >Change Password</button>

                <button className='back-button'>Back</button>
            </form> 
        </div>
      </div>
    </>
  )
}

export default ChangePassword
