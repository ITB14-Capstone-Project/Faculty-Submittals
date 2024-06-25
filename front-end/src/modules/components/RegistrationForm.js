import { useState } from 'react';
import '../styles/RegistrationForm.css';

const RegistrationForm = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [gender, setGender] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      setError('All fields are required.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    alert('Registration successful!');
    window.location.href = "/faculty/login"; 
  };


  const handleBack = () => {
    window.location.href = "/faculty/login/"; 
  };

  return (
    <div id='registration-form-container'>
      <h2 id='registration-form-title'>Create an Account</h2>
      {error && <div id='error-message'>{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className='form-group'>
          <input
            type='text'
            id='firstName'
            placeholder='Input your First Name...'
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>
        <div className='form-group'>
          <input
            type='text'
            id='lastName'
            placeholder='Input your Last Name...'
            name='lastname'
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>
        <div className='form-group'>
            <select
              value={gender}  
              id='gender'
              placeholder='Input your Gender...'
              onChange={(e) => setGender(e.target.value)}
              required
            >
              <option value="">Select your gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>    
            </select>
          </div>

        <div className='form-group'>
          <input
            type='email'
            id='email'
            placeholder='Input your Email...'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className='form-group'>
          <input
            type='password'
            id='password'
            placeholder='Input your Password...'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className='form-group'>
          <input
            type='password'
            id='confirmPassword'
             placeholder='Confirm your Password...'
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        <button id="register-button" type='submit'>Register</button>
        <button id="back-button" onClick={handleBack}>BACK</button>
      </form>
    </div>
  );
};

export default RegistrationForm;
