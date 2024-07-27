import React, { useState } from 'react';
import ForgotPasswordCSS from '../styles/ForgotPassword.module.css';

const ForgotPassword = () => {
  
  const handleBack = () => {

    if(localStorage.getItem('Role') === 'faculty'){
      window.location.href = 'faculty/login';
    } else {
         window.location.href = 'admin/login';
    }
  }
  const [finalPassword, setFinalPassword] = useState({
    id: 1001,
    username: 'anonymous',
    password: '1231234',
  });

  const [ID, setID] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [typedPassword, setTypedPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const forgotPassword = (event) => {
    event.preventDefault();
    
    if (typedPassword !== newPassword) {
      alert('Passwords do not match!');
      return;
    }

    if (finalPassword.id.toString() !== ID) {
      alert('ID not found!');
      return;
    }

    setFinalPassword({
      ...finalPassword,
      password: typedPassword,
    });

    alert("Password successfully changed!");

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
                placeholder='Input your New Password...'
                onChange={(event) => { setNewPassword(event.target.value) }}
              />

              <input
                type='password'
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
