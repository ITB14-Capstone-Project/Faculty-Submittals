import { useState } from 'react';
import RegistrationCSS from '../styles/RegistrationForm.module.css';

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    gender: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = async (event) => {
    event.preventDefault();

    const role = localStorage.getItem('Role');
    const url = role === 'faculty member' ? '/faculty/login' : '/admin/login';

    const fullname = formData.firstName + '' + formData.lastName; 

    if(formData.password !== formData.confirmPassword){
      alert("Password didn't match!");
      return;
    }
    const res = await fetch('http://127.0.0.1:8000/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: fullname,
                             email: formData.email, 
                             password: formData.password,
                             role: localStorage.getItem('Role') }),
    });
    const data = await res.json();

    if(!res.ok){
      if(data.message.name){
        let name = JSON.stringify(data.message.name);
        let convert = name.substring(2, name.length-2);

        alert(convert);
      } else if(data.message.email){

        let email = JSON.stringify(data.message.email);
        let convert = email.substring(2, email.length-2);

        alert(convert);
        
      } else if(data.message.password){
        let password = JSON.stringify(data.message.password);
        let convert = password.substring(2, password.length-2);

        alert(convert);
      }
    
     return;
    }

    let message = JSON.stringify(data.message);
    let convert = message.substring(1, message.length-2);

    alert(convert);
    window.location.href = url;
  };

   
  const handleBack = () => {
    const role = localStorage.getItem('Role');
    const url = role === 'faculty member' ? '/faculty/login' : '/admin/login';

    window.location.href = url;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  return (
    <div id={RegistrationCSS['registration']}>
      <div id={RegistrationCSS['registration-form-container']}>
        <h2 id={RegistrationCSS['registration-form-title']}>Create an Account</h2>
        <form onSubmit={handleSubmit}>
          <div className={RegistrationCSS['form-group']}>
            <div className={RegistrationCSS['section-1']}>
              <input
                type='text'
                id={RegistrationCSS['firstName']}
                name='firstName'
                placeholder='Input your First Name...'
                onChange={handleChange}
                value={formData.firstName}
                required
              />
              <input
                type='text'
                id={RegistrationCSS['lastName']}
                name='lastName'
                placeholder='Input your Last Name...'
                onChange={handleChange}
                value={formData.lastName}
                required
              />
            </div>
            <select
              id={RegistrationCSS['gender']}
              name='gender'
              placeholder='Input your Gender...'
              onChange={handleChange}
              value={formData.gender}
              required
            >
              <option value="">Select your gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
            <input
              type='email'
              id={RegistrationCSS['email']}
              name='email'
              placeholder='Input your Email...'
              onChange={handleChange}
              value={formData.email}
              required
            />
            <input
              type='password'
              id={RegistrationCSS['password']}
              name='password'
              placeholder='Input your Password...'
              onChange={handleChange}
              value={formData.password}
              required
            />
            <input
              type='password'
              id={RegistrationCSS['confirmPassword']}
              name='confirmPassword'
              placeholder='Confirm your Password...'
              onChange={handleChange}
              value={formData.confirmPassword}
              required
            />
          </div>
          <button id={RegistrationCSS["register-button"]} type='submit'>Register</button>
          <button id={RegistrationCSS["back-button"]} onClick={handleBack}>BACK</button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationForm;
