import React, { useState } from "react";
import { FiDownload, FiEye, FiFilePlus } from "react-icons/fi";
import {
  AiFillFileExcel,
  AiFillFileWord,
  AiFillFileText,
} from "react-icons/ai";

import styles from "../styles/ManageDocumentTemplate.module.css";

function ManageDocumentTemplate() {
  const [templates, setTemplates] = useState([
    {
      id: 1,
      code: "PNC AF-FO-59",
      description: "Individual Performance Commitment Review (IPCR) Form",
      fileFormat: "xlsx",
    },
    {
      id: 2,
      code: "PNC AA-FO-17",
      description: "Academic Consultation and Class Year Advising Form",
      fileFormat: "xls",
    },
    {
      id: 3,
      code: "PNC AA-FO-16",
      description: "Test Item Analysis Matrix",
      fileFormat: "xls",
    },
    {
      id: 4,
      code: "PNC AF-FO-96",
      description: "Declaration of Work Schedule",
      fileFormat: "doc",
    },
    {
      id: 5,
      code: "PNC AA-FO-15",
      description: "Table of Specification (TOS)",
      fileFormat: "xls",
    },
    {
      id: 6,
      code: "PNC AA-FO-06",
      description: "Outcomes Based Teaching and Learning Plan (OBTLP)",
      fileFormat: "docx",
    },
    {
      id: 7,
      code: "PNC AA-FO-11",
      description: "Teaching Personnel Load",
      fileFormat: "doc",
    },
  ]);

  const [showModal, setShowModal] = useState(false);

  const openModal = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const getFileIcon = (format) => {
    switch (format) {
      case "xls":
      case "xlsx":
        return <AiFillFileExcel className={styles.fileIconExcel} />;
      case "doc":
        return <AiFillFileWord className={styles.fileIconWord} />;
      case "docx":
        return <AiFillFileText className={styles.fileIconDocx} />;
      default:
        return null;
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Manage Document Templates</h1>
      <button className={styles.createButton} onClick={openModal}>
        <FiFilePlus className={styles.icon} /> Create New Template
      </button>
      <div className={styles.templateGrid}>
        {templates.map((template) => (
          <div key={template.id} className={styles.template}>
            <div className={styles.iconWrapper}>
              {getFileIcon(template.fileFormat)}
            </div>
            <div className={styles.info}>
              <h3 className={styles.code}>{template.code}</h3>
              <p className={styles.description}>{template.description}</p>
              <p className={styles.fileFormat}>
                File Format: {template.fileFormat}
              </p>
            </div>
            <div className={styles.actions}>
              <button className={styles.previewButton}>
                <FiEye className={styles.icon} /> Preview
              </button>
              <button className={styles.downloadButton}>
                <FiDownload className={styles.icon} /> Download
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <h2 className={styles.modalHeading}>Create New Template</h2>
            <label className={styles.label}>Code</label>
            <input
              type="text"
              placeholder="Enter template code"
              className={styles.input}
            />
            <label className={styles.label}>Description</label>
            <input
              type="text"
              placeholder="Enter template description"
              className={styles.input}
            />
            <label className={styles.label}>Choose File</label>
            <input type="file" className={styles.fileInput} />
            <div className={styles.modalActions}>
              <button className={styles.saveButton}>Save</button>
              <button className={styles.cancelButton} onClick={closeModal}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageDocumentTemplate;
