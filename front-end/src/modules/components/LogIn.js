import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Login.css';
import LogInImage from '../images/ccs-logo.png';

const LogIn = (props) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

 
    if (username === props.username && password === props.password) {
      window.location.href = `${props.path}`; 
    } else {
      setError('Username and password are required.');  
    }
  };

  return (
    <div className='login-page'>
      <div className='login-form'>
        <div className='login-header'>
          <img src={LogInImage} alt='DeptLogo'/>       
          <h2>{props.userType} Login</h2>    
          <p>Document Submittals Monitoring System</p>      
        </div>
        <form id="login-form" onSubmit={handleSubmit}>
          {error && <div className='error-message'>{error}</div>}
      
          <input 
            type='text' 
            placeholder='Enter your username' 
            id='username'
            value={username}
            onChange={(e) => setUsername(e.target.value)} 
            required 
          />
      
          <input 
            type='password' 
            placeholder='Enter your password' 
            id='password' 
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
          <button type='submit'>Login</button>
        </form>
        <Link to='/forgot-password' className='forgot-password-link'> 
          Forgot Password?
        </Link>
       
        {props.userType === 'faculty member' && (
          <div className="signup-section">
            <p>Don't have an account?</p>
            <Link to='/sign-up' className='signup-link'>
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default LogIn;
