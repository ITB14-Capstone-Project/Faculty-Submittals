import React,{ useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import RegistrationCSS from "../styles/RegistrationForm.module.css";

import { ToastContainer } from 'react-toastify';
import { useToastMessage } from "../hooks/useToastMessage";
import { useRegisterAccount } from "../hooks/register/useRegisterAccount";

const RegistrationForm = () => {
  const { notify } = useToastMessage()

  const { registerAccount, registerError, registerSuccess, setregisterError, setregisterSuccess } = useRegisterAccount()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    middlename: "",
    gender: "",
    role:"",
    program:"",
    email: "",
    password: "",
    confirmPassword: "",
  });


  const handleBack = () => {
    navigate(-1)
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleRegisterAccount = async (e) => {
    e.preventDefault()

    const data = {
      firstname: formData.firstName,
      lastname: formData.lastName,
      middlename: formData.middlename,
      email: formData.email,
      gender: formData.gender,
      role: formData.role,
      program: formData.program,
      password: formData.password,

    }
    await registerAccount(data)
  }

  useEffect(()=>{
    if(registerError){
      notify('error', registerError);
      setregisterError(null)
    } else if(registerSuccess){
      notify('success', registerSuccess);
      setregisterSuccess(null)
    }

  },[ registerError, registerSuccess, setregisterSuccess, setregisterError ])

  return (
    <div id={RegistrationCSS["registration"]}>
      <div id={RegistrationCSS["registration-form-container"]}>
        <h2 id={RegistrationCSS["registration-form-title"]}>
          Create an Account
        </h2>
        <form onSubmit={(e)=>handleRegisterAccount(e)}>
          <div className={RegistrationCSS["form-group"]}>
            <div className={RegistrationCSS["section-1"]}>
              <input
                type="text"
                id={RegistrationCSS["firstName"]}
                name="firstName"
                placeholder="Input your First Name..."
                onChange={handleChange}
                value={formData.firstName}
                required
              />

              <input
                type="text"
                id={RegistrationCSS["lastName"]}
                name="lastName"
                placeholder="Input your Last Name..."
                onChange={handleChange}
                value={formData.lastName}
                required
              />
            </div>
                    
            <input
                  type="text"
                  id={RegistrationCSS["middlename"]}
                  name="middlename"
                  placeholder="Input your Middle Initial/Name..."
                  onChange={handleChange}
                  value={formData.middlename}
                />
                
            <select
              id={RegistrationCSS["gender"]}
              name="gender"
              placeholder="Input your Gender..."
              onChange={handleChange}
              value={formData.gender}
              required
            >
              <option value="">Select your gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>

            <select
              id={RegistrationCSS["role"]}
              name="role"
              onChange={handleChange}
              value={formData.role}
              required
            >
              <option value="">Select your role</option>
              <option value="faculty_member">Faculty Member</option>
              <option value="admin_dean">Dean</option>
              <option value="admin_department_chair">Department Chair</option>
              <option value="admin_secretary">Secretary</option>
            </select>

            <select
              id={RegistrationCSS["program"]}
              name="program"
              onChange={handleChange}
              value={formData.program}
              required
            >
              <option value="">Select your program</option>
              <option value="computer_science">Computer Science</option>
              <option value="information_technology">Information Technology</option>
            </select>

            <input
              type="email"
              id={RegistrationCSS["email"]}
              name="email"
              placeholder="Input your Email..."
              onChange={handleChange}
              value={formData.email}
              required
            />
            <input
              type="password"
              id={RegistrationCSS["password"]}
              name="password"
              placeholder="Input your Password..."
              onChange={handleChange}
              value={formData.password}
              required
            />
            <input
              type="password"
              id={RegistrationCSS["confirmPassword"]}
              name="confirmPassword"
              placeholder="Confirm your Password..."
              onChange={handleChange}
              value={formData.confirmPassword}
              required
            />
          </div>
          <button id={RegistrationCSS["register-button"]} type="submit">
            Register
          </button>
          <button id={RegistrationCSS["back-button"]} onClick={handleBack}>
            BACK
          </button>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
};

export default RegistrationForm;
