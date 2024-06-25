import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Login.css';
import LogInImage from '../images/ccs-logo.png';

const LogIn = (props) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isModal, setIsModal] = useState(true); 

  const handleSubmit = (event) => {
    event.preventDefault();

    if (username === props.username && password === props.password) {
      window.location.href = `${props.path}`;
    } else {
      setError('Incorrect username or password.');
    }
  };

  const chooseAdminRole = (role) => {

    if(role === "departmentChair")
    {
      setIsModal(false);
      localStorage.setItem('adminRole', role);
    }
    else if(role === "dean")
    {
      setIsModal(false);
      localStorage.setItem('adminRole', role);
    }
    else if(role === "secretary")
    { 
      setIsModal(false);
      localStorage.setItem('adminRole', role);
    }
  }
  return (
    <div className='login-page'>
      <div className='login-form'>
        <div className='login-header'>
          <img src={LogInImage} alt='DeptLogo' />
          <h2>{props.userType} Login</h2>
          <p>Document Submittals Monitoring System</p>
        </div>

        {props.adminRole && (
        <div className={`modal ${isModal ? 'show' : {}}`}>
          <div className='modal-content'>
            <h2>Select Admin Role</h2>
              <div className='admin-role-cards'>
                {props.adminRole.map((value) => (
                  <div className='admin-role-card'>
                    <h3>
                      <button onClick={()=>{chooseAdminRole(value.role)}} >
                      {value.role}
                      </button>
                      </h3>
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
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />

          <input
            type='password'
            placeholder='Enter your password'
            id='input-password'
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <button type='submit'>Login</button>
        </form>
        <Link to='/forgot-password' className='forgot-password-link'>
          Forgot Password?
        </Link>

        {props.userType === 'faculty member' && (
          <div className='signup-section'>
            <p>Don't have an account?</p>
            <Link to='/sign-up' className='signup-link'>
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default LogIn;
