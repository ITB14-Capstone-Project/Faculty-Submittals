import React, { useContext, useEffect, useState } from 'react' //!! DO NOT REMOVE !!
import ChangePasswordCSS from "../styles/ChangePassword.module.css";
import { useNavigate } from 'react-router-dom';

import { useChangePassword } from '../hooks/change-password/useChangePassword';
import { ToastContainer } from 'react-toastify';
import { useToastMessage } from "../hooks/useToastMessage";

import { AuthContext as FacultyContext } from '../minor_class/Faculty_UI';
import { AuthContext as AdminContext } from '../major_class/Admin_UI';

const ChangePassword = () => {
  const { notify } = useToastMessage()

  const facultyContext = useContext(FacultyContext);
  const adminContext = useContext(AdminContext);

  const context = adminContext || facultyContext;
  const { id } = context || {};

  const { changePassword, changePasswordError,
  changePasswordSuccess } = useChangePassword()

  const navigate = useNavigate()
  const [ old_password, setOldPasword ] = useState('')
  const [ password, setNewPassword ] = useState('')
  const [ typed, setTypedNewPassword ] = useState('')

  const handleBackButton = () => {
    navigate(-1)
  };

  const handleCurrentPassword = (event) => {
    setOldPasword(event.target.value);
  };

  const handleNewPassword = (event) => {
    setNewPassword(event.target.value);
  };

  const handleTypedPassword = (event) => {
    setTypedNewPassword(event.target.value);
  };

  const handleSubmitChangePassword = async (e) => {
    e.preventDefault()

    if(typed !== password){
      notify('error', 'Password does not match, try it again!')
    }

    const data = { id, old_password, password }

    await changePassword(data);
  };

  useEffect(()=>{
    if(changePasswordError){
      notify('error', changePasswordError)
    } else if(changePasswordSuccess){
      notify('success', changePasswordSuccess)
    }

  },[ changePasswordError,
    changePasswordSuccess ])

  return (
    <>
      <div className={ChangePasswordCSS["change-password"]}>
        <div className={ChangePasswordCSS["change-password-form"]}>
            <div class={ChangePasswordCSS["danger-zone"]}>
              <h3>Danger Zone</h3>
              <p>These actions are irreversible. Please proceed with caution.</p>
            </div>

          <input
            type="password"
            onChange={handleCurrentPassword}
            placeholder="Type your current Password..."
          />
          <input
            type="password"
            onChange={handleNewPassword}
            placeholder="Type your new Password..."
          />
          <input
            type="password"
            onChange={handleTypedPassword}
            placeholder="Re-type your new Password..."
          />

          <button
            className={ChangePasswordCSS["submit-password"]}
            onClick={handleSubmitChangePassword}
          >
            Change Password
          </button>

          <button
            onClick={handleBackButton}
            className={ChangePasswordCSS["back-button"]}
          >
            Back
          </button>
        </div>
        <ToastContainer />
      </div>
    </>
  );
};

export default ChangePassword;
