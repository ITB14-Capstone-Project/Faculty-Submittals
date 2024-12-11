import React from "react";
import styles from "../styles/ForgotPasswordModal.module.css";
import ManageRepositoryCSS from "../styles/ManageRepository.module.css"

const ForgotPasswordModal = ({ isOpen, onClose, adminEmails }) => {
  if (!isOpen) return null;

  return (
    <div className={ManageRepositoryCSS["modal-overlay"]} onClick={onClose}>
      <div className={ManageRepositoryCSS["modal-content"]} onClick={(e) => e.stopPropagation()}>
        <div className={ManageRepositoryCSS["modal-header"]}>
          <h2 className={styles.modalTitle}>Forgot Password?</h2>
        </div>
          <p className={styles.modalMessage}>
            If you've forgotten your password, please contact any of the following
            administrators for assistance:
          </p>
          <ul 
          style={{ listStyle: "none" }}
          className={ManageRepositoryCSS["modal-buttons-container"]}>
            {adminEmails.map((email, index) => (
              <li key={index} className={styles.emailItem}>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
                  target="_blank"
                >
                  {email}
                </a>
              </li>
            ))}
          </ul>
          <button className={styles.closeButton} onClick={onClose}>
            Close
          </button>
      </div>
    </div>
  );
};

export default ForgotPasswordModal;
