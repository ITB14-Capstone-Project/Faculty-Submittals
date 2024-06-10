import '../styles/Login.css';
import LogInImage from '../images/ccs-logo.png';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const LogIn = (props) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (username === props.username && password === props.password) {
      window.location.href = `${props.path}`; 
      
    }
    else
    {
        setError('Username and password are required.');  
    }

    
  };

  return (
    <div className='login-page'>
      <div className='login-form'>
        <div className='login-header'>
          <img src={LogInImage} alt='DeptLogo'/>       
          <h2>{props.userType} login</h2>    
          <p>Document Submittals Monitoring Sytem</p>      
        </div>
        <form onSubmit={handleSubmit}>
          {error && <div className='error-message'>{error}</div>}
          {/* <label>Username</label> */}
          <input 
            type='text' 
            placeholder='Enter your username' 
            id='username'
            value={username}
            onChange={(e) => setUsername(e.target.value)} 
            required 
          />
          {/* <label>Password</label> */}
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
      </div>
    </div>
  );
}

export default LogIn;
