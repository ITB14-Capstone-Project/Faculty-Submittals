import React from 'react' //!! DO NOT REMOVE !!
import ChangePasswordCSS from "../styles/ChangePassword.module.css";

const ChangePassword = () => {
  const handleBackButton = () => {
    window.location.href = "dashboard";
  };

  const handleId = (event) => {
    // setId(event.target.value);
  };

  const handleCurrentPassword = (event) => {
    // setCurrentPassword(event.target.value);
  };

  const handleNewPassword = (event) => {
    // setNewPassword(event.target.value);
  };

  const handleTypedPassword = (event) => {
    // setTypedNewPassword(event.target.value);
  };

  const handleSubmitChangePassword = async () => {
    // await handleChangePassword();
  };
  return (
    <>
      <div className={ChangePasswordCSS["change-password"]}>
        <div className={ChangePasswordCSS["change-password-form"]}>
          <input type="text" onChange={handleId} placeholder="Type your Id" />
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
      </div>
    </>
  );
};

export default ChangePassword;
