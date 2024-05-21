import React, { useState } from 'react';
import '../../styles/Login.css'; 
import DeptLogo from '../../images/ccs-login-logo.png';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    if (formData.email === 'faculty@gmail.com' && formData.password === 'faculty123') {
      alert('Login successful!');
  
      /* Delay effect */
      setTimeout(function() {
          window.location.href = "./faculty/dashboard"; 
          // window.close();
      }, 1000); 
  } else {
      setError('Invalid email or password');
  }
  
  };

 
  return (
    <div className="container">
      <aside className="aside-info">
        <img src={DeptLogo} alt="Department Logo" />
        <h1>Document Submittals Monitoring System</h1>
      
      </aside>
      <main className="login-form">
        <h2>Faculty Login</h2>

        {error && <p className="error">{error}</p>}
        
        <form onSubmit={handleSubmit}>

          <input 
            type="email" 
            name="email" 
            value={formData.email}
            onChange={handleChange}
            placeholder="Email" 
            required 
          />

          <input 
            type="password" 
            name="password" 
            value={formData.password}
            onChange={handleChange}
            placeholder="Password" 
            required 
          />

          <button type="submit">Login</button>
        
          <a href="faculty/handle" className="forgot-password-link">Forgot Password?</a>

        </form>
      </main>
    </div>
  );
};

export default Login;
