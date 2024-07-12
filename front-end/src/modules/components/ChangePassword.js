import React, { useState } from 'react';
import '../styles/ChangePassword.css';

const ChangePassword = (props) => {
  
  const[finalPassword, setFinalPassword] = useState([
   {
    username: 'anonymous', password: '1231234',
   },
  ])
  const[ID, setID] = useState('');
  const[currentPassword, setCurrentPassword] = useState('');
  const[typedPassword, setTypedPassword] = useState('');
  const[newPassword, setNewPassword] = useState('');

  const changePassword = (event) => {
    event.preventDefault();
    if(typedPassword !== newPassword)
    {
      alert('Password do not match!');
    }
    setFinalPassword({...finalPassword,
       typedPassword,
    });


    finalPassword.forEach((value)=>{
      alert(`username: ${value.username}, password: ${value.password}`);
    })
   
   
    alert(props.type)

    if(props.type === 'faculty')
    {
      window.location.href = '/faculty/login';
    }
    else if(props.type === 'admin')
    {
      window.location.href = '/admin/login';
    }



  }
  return (
    <section>

  <div className='change-password-form'>
    <div className='overlay'> 
    <div className={props.type !== 'forgotPassword' ? 'no-color-form' : 'change-password-form-content'}>
    <h1 className='heading'> Change your Password </h1>
      <form onSubmit={changePassword}>

      <input
          type='text'
          value={ID}
          placeholder='Input your ID...'
          onChange={(event)=>{ setID(event.target.value) }}
        />

        <input
          type='text'
          value={currentPassword}
          placeholder='Input your Current Password...'
          onChange={(event)=>{ setCurrentPassword(event.target.value) }}
        />

        <input
          type='text'
          placeholder='Input your New Password...'
          onChange={(event)=>{ setNewPassword(event.target.value) }}
        />

        <input
          type='text'
          placeholder='Re-type New Password...'
          onChange={(event)=>{ setTypedPassword(event.target.value) }}
        />

        <button> Save </button>
      </form>
      </div>
    </div>
    </div>

    </section>
  );
};

export default ChangePassword;
