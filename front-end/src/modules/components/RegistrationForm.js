import { useState, useEffect } from 'react';
import '../styles/RegistrationForm.css';

const RegistrationForm = () => {

  const [deptChair, setDeptChairData] = useState({
    deptFirstName: '',
    deptLastName: '',
    deptGender: '',
    deptEmail: '',
    deptPassword: '',
    deptConfirmPassword: ''
  });

  const [dean, setDeanRegistration] = useState({
    deanFirstName: '',
    deanLastName: '',
    deanGender: '',
    deanEmail: '',
    deanPassword: '',
    deanConfirmPassword: ''
  });

  const [secretary, setSecretaryRegistration] = useState({
    secFirstName: '',
    secLastName: '',
    secGender: '',
    secEmail: '',
    secPassword: '',
    secConfirmPassword: ''
  });

  const [facultyMember, setFacultyMemberRegistration] = useState({
    FacultyFirstName: '',
    FacultyLastName: '',
    FacultyGender: '',
    FacultyEmail: '',
    FacultyPassword: '',
    FacultyConfirmPassword: ''
  });


  //-----DRAFT const [error, setError] = useState('');

  useEffect(() => {
    const adminRole = localStorage.getItem('adminRole');

    switch (adminRole) {
      case 'deptChair':
        setDeptChairData(prevState => ({
          ...prevState,
          deptFirstName: '',
          deptLastName: '',
          deptGender: '',
          deptEmail: '',
          deptPassword: '',
          deptConfirmPassword: ''
        }));
        break;
      case 'dean':
        setDeanRegistration(prevState => ({
          ...prevState,
          deanFirstName: '',
          deanLastName: '',
          deanGender: '',
          deanEmail: '',
          deanPassword: '',
          deanConfirmPassword: ''
        }));
        break;
      case 'secretary':
        setSecretaryRegistration(prevState => ({
          ...prevState,
          secFirstName: '',
          secLastName: '',
          secGender: '',
          secEmail: '',
          secPassword: '',
          secConfirmPassword: ''
        }));
        break;
      case 'facultyMember':
        setFacultyMemberRegistration(prevState => ({
          ...prevState,
          FacultyFirstName: '',
          FacultyLastName: '',
          FacultyGender: '',
          FacultyEmail: '',
          FacultyPassword: '',
          FacultyConfirmPassword: ''
        }));
        break;

      default:      
        break;
    }
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
   
    switch (localStorage.getItem('adminRole')) {
      case 'deptChair':
        window.location.href = "/admin/login"; 
        break;
      case 'dean':
        window.location.href = "/admin/login"; 
        break;
      case 'secretary':
        window.location.href = "/admin/login"; 
        break;
      case 'facultyMember':
        window.location.href = "/faculty/login"; 
        break;
      default:
        break;
    }
  };

  const handleBack = () => {
    window.location.href = "/faculty/login"; 
  };

  return (
    <div id='registration-form-container'>
      <h2 id='registration-form-title'>Create an Account</h2>
      
      {/*-----DRAFT {error && <div id='error-message'>{error}</div>} */}

      <form onSubmit={handleSubmit}>
        <div className='form-group'>
          <input
            type='text'
            id='firstName'
            placeholder='Input your First Name...'
            value={
              deptChair ? deptChair.deptFirstName :
              dean ? dean.deanFirstName :
              secretary ? secretary.secFirstName :
              facultyMember && facultyMember.FacultyFirstName
            }
            onChange={(e) => {
              if (deptChair) setDeptChairData({ ...deptChair, deptFirstName: e.target.value });
              else if (dean) setDeanRegistration({ ...dean, deanFirstName: e.target.value });
              else if (secretary) setSecretaryRegistration({ ...secretary, secFirstName: e.target.value });
              else if (facultyMember) setFacultyMemberRegistration({ ...facultyMember, FacultyFirstName: e.target.value });
            }}
            required
          />
        </div>
        <div className='form-group'>
          <input
            type='text'
            id='lastName'
            placeholder='Input your Last Name...'
            name='lastname'
            value={
              deptChair ? deptChair.deptLastName :
              dean ? dean.deanLastName :
              secretary ? secretary.secLastName :
              facultyMember && facultyMember.FacultyLastName
            }
            onChange={(e) => {
              if (deptChair) setDeptChairData({ ...deptChair, deptLastName: e.target.value });
              else if (dean) setDeanRegistration({ ...dean, deanLastName: e.target.value });
              else if (secretary) setSecretaryRegistration({ ...secretary, secLastName: e.target.value });
              else if (facultyMember) setFacultyMemberRegistration({ ...facultyMember, FacultyLastName: e.target.value });
            }}
            required
          />
        </div>
        <div className='form-group'>
          <select
            value={
              deptChair ? deptChair.deptGender :
              dean ? dean.deanGender :
              secretary ? secretary.secGender :
              facultyMember && facultyMember.FacultyGender
            }
            id='gender'
            placeholder='Input your Gender...'
            onChange={(e) => {
              if (deptChair) setDeptChairData({ ...deptChair, deptGender: e.target.value });
              else if (dean) setDeanRegistration({ ...dean, deanGender: e.target.value });
              else if (secretary) setSecretaryRegistration({ ...secretary, secGender: e.target.value });
              else if (facultyMember) setFacultyMemberRegistration({ ...facultyMember, FacultyGender: e.target.value });
            }}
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
            value={
              deptChair ? deptChair.deptEmail :
              dean ? dean.deanEmail :
              secretary ? secretary.secEmail :
              facultyMember && facultyMember.FacultyEmail
            }
            onChange={(e) => {
              if (deptChair) setDeptChairData({ ...deptChair, deptEmail: e.target.value });
              else if (dean) setDeanRegistration({ ...dean, deanEmail: e.target.value });
              else if (secretary) setSecretaryRegistration({ ...secretary, secEmail: e.target.value });
              else if (facultyMember) setFacultyMemberRegistration({ ...facultyMember, FacultyEmail: e.target.value });
            }}
            required
          />
        </div>
        <div className='form-group'>
          <input
            type='password'
            id='password'
            placeholder='Input your Password...'
            value={
              deptChair ? deptChair.deptPassword :
              dean ? dean.deanPassword :
              secretary ? secretary.secPassword :
              facultyMember && facultyMember.FacultyPassword
            }
            onChange={(e) => {
              if (deptChair) setDeptChairData({ ...deptChair, deptPassword: e.target.value });
              else if (dean) setDeanRegistration({ ...dean, deanPassword: e.target.value });
              else if (secretary) setSecretaryRegistration({ ...secretary, secPassword: e.target.value });
              else if (facultyMember) setFacultyMemberRegistration({ ...facultyMember, FacultyPassword: e.target.value });
            }}
            required
          />
        </div>
        <div className='form-group'>
          <input
            type='password'
            id='confirmPassword'
            placeholder='Confirm your Password...'
            value={
              deptChair ? deptChair.deptConfirmPassword :
              dean ? dean.deanConfirmPassword :
              secretary ? secretary.secConfirmPassword :
              facultyMember && facultyMember.FacultyConfirmPassword
            }
            onChange={(e) => {
              if (deptChair) setDeptChairData({ ...deptChair, deptConfirmPassword: e.target.value });
              else if (dean) setDeanRegistration({ ...dean, deanConfirmPassword: e.target.value });
              else if (secretary) setSecretaryRegistration({ ...secretary, secConfirmPassword: e.target.value });
              else if (facultyMember) setFacultyMemberRegistration({ ...facultyMember, FacultyConfirmPassword: e.target.value });
            }}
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
