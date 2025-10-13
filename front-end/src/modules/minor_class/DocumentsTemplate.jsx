import React, { useState, useEffect } from "react";
import axios from "axios";
import { FiDownload, FiEye } from "react-icons/fi";
import {
  AiFillFileExcel,
  AiFillFileWord,
  AiFillFileText,
} from "react-icons/ai";

import SetDocumentsCSS from "../styles/SetDocuments.module.css"
import styles from "../styles/ManageDocumentTemplate.module.css";
import UseLoading from "../hooks/useLoading";

function DocumentsTemplate() {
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

  const [templates, setTemplates] = useState([]);
  const [loading2, setLoading2] = useState(true);
  const [error2, setError2] = useState(null);

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/document-templates`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        setTemplates(response.data.templates);
      } catch (error) {
        setError2(error.message);
      } finally {
        setLoading2(false);
      }
    };

    fetchTemplates();
  }, [templates]);

  if (loading2) return <UseLoading />;
  if (error2) return <p>Error: {error2}</p>;

  return (
    <div className={`${styles.container} ${SetDocumentsCSS['main-content']}`}>
      <h1 className={styles.heading}>Document Templates</h1>
      <div className={styles.templateGrid}>
        {templates.length === 0 ? (
        <p style={{textAlign: 'center', color: 'gray'}}>You have not yet added a document template.</p>
      ) :  (
        templates.map((template) => (
          <div key={template.id} className={styles.template}>
            <div className={styles.iconWrapper}>
              {getFileIcon(template.mime_type)}
            </div>
            <div className={styles.info}>
              <h3 className={styles.code}>{template.template_code}</h3>
              <p className={styles.description}>
                {template.template_description}
              </p>
              <p className={styles.fileFormat}>
                File Format: {template.mime_type}
              </p>
            </div>
            <div className={styles.actions}>
              <a
                className={styles.downloadButton}
                href={`${import.meta.env.VITE_APP_BACKEND_URL}/${template.file_url}`}
                rel="noopener noreferrer"
              >
                <FiDownload className={styles.icon} /> Download File
              </a>
            </div>
          </div>
        )))}
       
      </div>
    </div>
  );
}

export default DocumentsTemplate;
