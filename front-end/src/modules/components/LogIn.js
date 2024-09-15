import React, { useState, useEffect } from 'react'
import { FaUserGraduate  } from 'react-icons/fa'
import { Link , useNavigate} from 'react-router-dom'
import LoginCSS from '../styles/Login.module.css'
import LogInImage from '../images/ccs-logo.png'
import { useLogin } from '../hooks/useLogin'

const LogIn = (props) => {
  const navigate = useNavigate();
  const { login, isAuthenticated ,  error } = useLogin();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isAdmin, setIsAdminModal] = useState(false);
  const [isLoading , setIsLoading] = useState(false);

    useEffect(()=>{
      if(props.userType === 'admin')
        {
          setIsAdminModal(true);
        }
        localStorage.setItem('Role', props.userType);
    },[props.userType, props.path])

  
   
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
        break;  
    }
  };

  const handleSubmit = async (event) => { 
      event.preventDefault();
      await login(username, password);
    
      if(isAuthenticated){
      
        setIsLoading(true);
        setTimeout(()=>{
          navigate(props.path);
        }, 2000)
      }
  };
  

  return (
    <div className={LoginCSS['login-page']}>
      <div className={LoginCSS['login-form']}>
        <div className={LoginCSS['login-header']}>
          <img src={LogInImage} alt='DeptLogo' />
          <h2>{props.userType} Login</h2>
          <p>Document Submittals Monitoring System</p>
        </div>

        {isAdmin && (
          <div className={LoginCSS['modal']}>
            <div className={LoginCSS['modal-content']}>
              <h2>Select Admin Role</h2>
              <div className={LoginCSS['admin-role-cards']}>
                {props.adminRole.map((value, index) => (
                    <button key={index} onClick={()=>{chooseAdminRole(value.role)}}>
                      <FaUserGraduate/>{value.role}
                    </button>
                ))}
              </div>
            </div>
          </div>
        ) }
    
      
        <form id={LoginCSS['login-form']} onSubmit={handleSubmit}>
          {error && <div className={LoginCSS['error-message']}>{error}</div>}

          <input
            type='text'
            placeholder='Enter your username'
            id={LoginCSS['input-username']}
            onChange={(event) => setUsername(event.target.value.trim().toLowerCase())}
            required
          />

          <input
            type='password'
            placeholder='Enter your password'
            id={LoginCSS['input-password']}
            onChange={(event) => setPassword(event.target.value.trim().toLowerCase())}
            required
          />

          <button type='submit'>
            {isLoading ? 
                  <div className={LoginCSS['spinner']}/> 
              : 'Login'}            
          </button>
        </form>

        <Link to='/forgot-password' className={LoginCSS['forgot-password-link']}>
          Forgot Password?
        </Link>

        <div className={LoginCSS['signup-section']}>
          <p>Don't have an account?</p>
          <Link to='/sign-up' className={LoginCSS['signup-link']}>
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LogIn;
