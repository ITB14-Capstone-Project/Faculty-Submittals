import React, { useState } from "react";
import { FiDownload, FiEye } from "react-icons/fi";
import {
  AiFillFileExcel,
  AiFillFileWord,
  AiFillFileText,
} from "react-icons/ai";

import styles from "../styles/ManageDocumentTemplate.module.css";

const DocumentsTemplate = () => {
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
    <div>
      <h1 className={styles.heading}>Document Templates</h1>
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
    </div>
  );
};

export default DocumentsTemplate;
