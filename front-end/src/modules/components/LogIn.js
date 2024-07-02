import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Login.css';
import LogInImage from '../images/ccs-logo.png';

const LogIn = (props) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isAdmin, setIsAdminModal] = useState(true);


  const chooseAdminRole = (role) => {
    switch (role) {
      case "departmentChair":
      case "dean":  
      case "secretary":
        localStorage.setItem('Role', role);
        setIsAdminModal(false);
        break;
        
      default:
        localStorage.setItem('Role', props.userType);
        setIsAdminModal(true);
        break;
    }
  };

  const handleSubmit = (event) => { 
      event.preventDefault();

      if(props.userType === 'faculty member')
        {
          localStorage.setItem('Role',  props.userType)
          if (username === props.username && password === props.password) {
            window.location.href = props.path;
           } else {
             setError('Incorrect username or password.');
           }
        } else {

          if (username === props.username && password === props.password) {
            window.location.href = props.path;
           } else {
             setError('Incorrect username or password.');
           }
        }
     
  };

  return (
    <div className='login-page'>
      <div className='login-form'>
        <div className='login-header'>
          <img src={LogInImage} alt='DeptLogo' />
          <h2>{props.userType} Login</h2>
          <p>Document Submittals Monitoring System</p>
        </div>

        {props.userType === 'admin' &&  isAdmin && (
          
          <div className='modal show'>
            <div className='modal-content'>
              <h2>Select Admin Role</h2>
              <div className='admin-role-cards'>
                {props.adminRole.map((value, index) => (
                  <div className='admin-role-card' key={index}>
                    <button style={{fontSize: '8.5px'}} onClick={()=>{chooseAdminRole(value.role)}}>
                      {value.role}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
    
      
        <form id='login-form' onSubmit={handleSubmit}>
          {error && <div className='error-message'>{error}</div>}

          <input
            type='text'
            placeholder='Enter your username'
            id='input-username'
            onChange={(event) => setUsername(event.target.value)}
            required
          />

          <input
            type='password'
            placeholder='Enter your password'
            id='input-password'
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button type='submit'>Login</button>
        </form>

        <Link to='/forgot-password' className='forgot-password-link'>
          Forgot Password?
        </Link>

        <div className='signup-section'>
          <p>Don't have an account?</p>
          <Link to='/sign-up' className='signup-link'>
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LogIn;
