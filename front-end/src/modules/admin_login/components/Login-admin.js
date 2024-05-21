import React, { useState } from 'react';
import '../styles/Login.css'; 
import DeptLogo from '../../images/ccs-login-logo.png';
import { Link } from 'react-router-dom';

const Admin = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleLogin = () => {
    if (formData.email === 'admin@gmail.com' && formData.password === 'admin123') {
      alert('Login successful!');
      // Navigate to the dashboard after successful login
    } else {
      setError('Invalid email or password');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    handleLogin(); // Call handleLogin function to perform login
  };

  return (
    <div className="container">
      <main className="login-form">
        <h2>Admin Login</h2>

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
          {/* Remove onClick from button */}
          <button type="submit">Login</button>
          {/* Adjust Link to navigate to the correct route */}
          <Link to="/dashboard" className="forgot-password-link">Forgot Password?</Link>
        </form>
      </main>
      <aside className="aside-info">
        <img src={DeptLogo} alt="Department Logo" />
        <h1>Document Submittals Monitoring System</h1>
      </aside>
    </div>
  );
};

export default Admin;
