import React, { useState } from 'react';
import ForgotPasswordCSS from '../styles/ForgotPassword.module.css';
import { useForgotPassword } from '../hooks/useForgotPassword';

const ForgotPassword = () => {
  const { handleForgotPassword } = useForgotPassword();

  const handleBack = () => {

    if(localStorage.getItem('Role') === 'faculty'){
      window.location.href = 'faculty/login';
    } else {
         window.location.href = 'admin/login';
    }
  }


  const [ID, setID] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [typedPassword, setTypedPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const forgotPassword = async (event) => {
    event.preventDefault();

    await handleForgotPassword(
       currentPassword, newPassword, typedPassword  , ID);

  };

  return (
    <section>
      <div className={ForgotPasswordCSS['forgot-password']}>
          <div className={ForgotPasswordCSS['forgot-password-form-content']}>
            <h1 className={ForgotPasswordCSS['heading']}>Change your Password</h1>
            <form onSubmit={forgotPassword}>

              <input
                type='text'
                value={ID}
                placeholder='Input your ID...'
                onChange={(event) => { setID(event.target.value) }}
              />

              <input
                type='password'
                value={currentPassword}
                placeholder='Input your Current Password...'
                onChange={(event) => { setCurrentPassword(event.target.value) }}
              />

              <input
                type='password'
                value={newPassword}
                placeholder='Re-type New Password...'
                onChange={(event) => { setNewPassword(event.target.value) }}
              />
              
              <input
                type='password'
                value={typedPassword}
                placeholder='Re-type New Password...'
                onChange={(event) => { setTypedPassword(event.target.value) }}
              />

              <button 
              className={ForgotPasswordCSS["save-button"]} 
              type="submit"
              >Save</button>

              <button 
              className={ForgotPasswordCSS['back-button']} 
              type="button" 
              onClick={handleBack}
              >Back</button>

            </form>

          </div>
   
      </div>
    </section>
  );
};

export default ForgotPassword;
