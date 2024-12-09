import React, { useState, useEffect } from "react";
import { FaUserGraduate } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import LoginCSS from "../styles/Login.module.css";
import LogInImage from "../images/ccs-logo.png";
import { useAuth } from "../hooks/AuthProvider";
import ForgotPasswordModal from "./ForgotPasswordModal";

const LogIn = (props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, isAuthenticated, error, isLoading } = useAuth();
  const navigate = useNavigate();
  const [isClick, setIsClick] = useState(false);

  const [isModalOpen, setModalOpen] = useState(false);

  const adminEmails = [
    "pelagiolander68@gmail.com",
    "ferreralastair30@gmail.com",
  ];

  const handleForgotPasswordClick = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { success, correctRole } = await login(
      email,
      password,
      props.userType
    );

    if (success && correctRole) navigate(props.path);

    setIsClick(true);
  };

  return (
    <div className={LoginCSS["login-page"]}>
      <div className={LoginCSS["login-form"]}>
        <div className={LoginCSS["login-header"]}>
          <img src={LogInImage} alt="DeptLogo" />
          <h2>{props.userType} Login</h2>
          <p>Document Submittals Monitoring System</p>
        </div>

        <form id={LoginCSS["login-form"]} onSubmit={handleSubmit}>
          {error && (
            <div className={LoginCSS["error-message"]}>
              {error.email ? error.email : error}
            </div>
          )}
          <label htmlFor="email">Enter your email</label>
          <span className={LoginCSS["format"]}>
            Email format: lastname[last 2 digits of your id]@gmail.com
          </span>
          <input
            type="text"
            placeholder="(e.g. doe21@gmail.com)"
            name="emal"
            id={LoginCSS["input-username"]}
            onChange={(event) =>
              setEmail(event.target.value.trim().toLowerCase())
            }
            required
          />
          <label htmlFor="password">Enter your password</label>
          <input
            type="password"
            placeholder="Enter your password"
            name="password"
            id={LoginCSS["input-password"]}
            onChange={(event) => setPassword(event.target.value.trim())}
            required
          />

          <button type="submit" disabled={isLoading}>
            {isLoading ? <div className={LoginCSS["spinner"]} /> : "Login"}
          </button>
        </form>

        <button
          className={LoginCSS["forgot-password-link"]}
          onClick={handleForgotPasswordClick}
        >
          Forgot Password?
        </button>

        <ForgotPasswordModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          adminEmails={adminEmails}
        />

        <div className={LoginCSS["signup-section"]}>
          <p>Don't have an account?</p>
          <Link to="/sign-up" className={LoginCSS["signup-link"]}>
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LogIn;
