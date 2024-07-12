import { useState, useEffect } from 'react';
import RegistrationCSS from '../styles/RegistrationForm.module.css';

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
   
    switch (localStorage.getItem('Role')) {
      case 'departmentChair':
        window.location.href = "/admin/login"; 
        break;
      case 'dean':
        window.location.href = "/admin/login"; 
        break;
      case 'secretary':
        window.location.href = "/admin/login"; 
        break;
      case 'faculty member':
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
    <div id={RegistrationCSS['registration']}>
        <div id={RegistrationCSS['registration-form-container']}>
          <h2 id={RegistrationCSS['registration-form-title']}>Create an Account</h2>
          
          {/*-----DRAFT {error && <div id='error-message'>{error}</div>} */}

          <form onSubmit={handleSubmit}>
            <div className={RegistrationCSS['form-group']}>
              <div className={RegistrationCSS['section-1']}>         
                <input
                  type='text'
                  id={RegistrationCSS['firstName']}
                  placeholder='Input your First Name...'
                  onChange={(e) => (
                    <>
                      {deptChair ? setDeptChairData({ ...deptChair, deptFirstName: e.target.value }): 
                      dean ? setDeanRegistration({ ...dean, deanFirstName: e.target.value }):
                      secretary ? setSecretaryRegistration({ ...secretary, secFirstName: e.target.value }):
                      facultyMember ? setFacultyMemberRegistration({ ...facultyMember, FacultyFirstName: e.target.value }): ''}
                    </>

                  )}
                  required
                />
                
                <input
                  type='text'
                  id={RegistrationCSS['lastName']}
                  placeholder='Input your Last Name...'
                  name='lastname'   
                  onChange={(e) => {
                    if (deptChair) setDeptChairData({ ...deptChair, deptLastName: e.target.value });
                    else if (dean) setDeanRegistration({ ...dean, deanLastName: e.target.value });
                    else if (secretary) setSecretaryRegistration({ ...secretary, secLastName: e.target.value });
                    else if (facultyMember) setFacultyMemberRegistration({ ...facultyMember, FacultyLastName: e.target.value });
                  }}
                  required
                />
              </div>
            
              <select 
                id={RegistrationCSS['gender']}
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
 
              <input
                type='email'
                id={RegistrationCSS['email']}
                placeholder='Input your Email...'
                onChange={(e) => {
                  if (deptChair) setDeptChairData({ ...deptChair, deptEmail: e.target.value });
                  else if (dean) setDeanRegistration({ ...dean, deanEmail: e.target.value });
                  else if (secretary) setSecretaryRegistration({ ...secretary, secEmail: e.target.value });
                  else if (facultyMember) setFacultyMemberRegistration({ ...facultyMember, FacultyEmail: e.target.value });
                }}
                required
              />

              <input
                type='password'
                id={RegistrationCSS['password']}
                placeholder='Input your Password...'
                onChange={(e) => {
                  if (deptChair) setDeptChairData({ ...deptChair, deptPassword: e.target.value });
                  else if (dean) setDeanRegistration({ ...dean, deanPassword: e.target.value });
                  else if (secretary) setSecretaryRegistration({ ...secretary, secPassword: e.target.value });
                  else if (facultyMember) setFacultyMemberRegistration({ ...facultyMember, FacultyPassword: e.target.value });
                }}
                required
              />

              <input
                type='password'
                id={RegistrationCSS['confirmPassword']}
                placeholder='Confirm your Password...'
                onChange={(e) => {
                  if (deptChair) setDeptChairData({ ...deptChair, deptConfirmPassword: e.target.value });
                  else if (dean) setDeanRegistration({ ...dean, deanConfirmPassword: e.target.value });
                  else if (secretary) setSecretaryRegistration({ ...secretary, secConfirmPassword: e.target.value });
                  else if (facultyMember) setFacultyMemberRegistration({ ...facultyMember, FacultyConfirmPassword: e.target.value });
                }}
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
