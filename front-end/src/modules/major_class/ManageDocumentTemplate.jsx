import React, { useState, useEffect } from "react";
import axios from "axios";
import { FiDownload, FiEye, FiFilePlus } from "react-icons/fi";
import {
  AiFillFileExcel,
  AiFillFileWord,
  AiFillFileText,
} from "react-icons/ai";

import styles from "../styles/ManageDocumentTemplate.module.css";
import UseLoading from "../hooks/useLoading";
import { useToastMessage } from "../hooks/useToastMessage";
import { useOpenDocument } from "../hooks/usePreviewDocument";

function ManageDocumentTemplate() {
  // const [templates, setTemplates] = useState([
  //   {
  //     id: 1,
  //     code: "PNC AF-FO-59",
  //     description: "Individual Performance Commitment Review (IPCR) Form",
  //     fileFormat: "xlsx",
  //   },
  //   {
  //     id: 2,
  //     code: "PNC AA-FO-17",
  //     description: "Academic Consultation and Class Year Advising Form",
  //     fileFormat: "xls",
  //   },
  //   {
  //     id: 3,
  //     code: "PNC AA-FO-16",
  //     description: "Test Item Analysis Matrix",
  //     fileFormat: "xls",
  //   },
  //   {
  //     id: 4,
  //     code: "PNC AF-FO-96",
  //     description: "Declaration of Work Schedule",
  //     fileFormat: "doc",
  //   },
  //   {
  //     id: 5,
  //     code: "PNC AA-FO-15",
  //     description: "Table of Specification (TOS)",
  //     fileFormat: "xls",
  //   },
  //   {
  //     id: 6,
  //     code: "PNC AA-FO-06",
  //     description: "Outcomes Based Teaching and Learning Plan (OBTLP)",
  //     fileFormat: "docx",
  //   },
  //   {
  //     id: 7,
  //     code: "PNC AA-FO-11",
  //     description: "Teaching Personnel Load",
  //     fileFormat: "doc",
  //   },
  // ]);

  const [file, setFile] = useState(null);
  const [templateCode, setTemplateCode] = useState(null);
  const [templateDescription, setTemplateDescription] = useState(null);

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

  const { notify } = useToastMessage();
  const { setdocumentPath } = useOpenDocument();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);

  const [templates, setTemplates] = useState([]);
  const [loading2, setLoading2] = useState(true);
  const [error2, setError2] = useState(null);

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const response = await axios.get(
          "http://127.0.0.1:8000/api/admin/document-templates",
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
  }, []);

  if (loading2) return <p>Loading...</p>;
  if (error2) return <p>Error: {error2}</p>;

  const createDocumentTemplate = async () => {
    setLoading(true);

    const data = {
      template_code: templateCode,
      template_description: templateDescription,
      file,
    };

    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value);
    });

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/admin/document-template",
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setLoading(false);
      setShowModal(false);
      setSuccess(true);

      setSuccessMessage(response.data.message);
    } catch (error) {
      setError(error.message);
    }
  };

  if (error) notify("error", error);

  if (!loading && success) {
    notify("success", successMessage);
  }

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
              <a className={styles.previewButton} href={`http://127.0.0.1:8000${template.file_url}`} target="_blank">
                <FiEye className={styles.icon} /> Preview
              </a>
              <a
                className={styles.downloadButton}
                href={`http://127.0.0.1:8000${template.file_url}`}
                rel="noopener noreferrer"
              >
                <FiDownload className={styles.icon} /> Download File
              </a>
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
              onChange={(e) => setTemplateCode(e.target.value)}
            />
            <label className={styles.label}>Description</label>
            <input
              type="text"
              placeholder="Enter template description"
              className={styles.input}
              onChange={(e) => setTemplateDescription(e.target.value)}
            />
            <label className={styles.label}>Choose File</label>
            <input
              type="file"
              className={styles.fileInput}
              onChange={(e) => setFile(e.target.files[0])}
            />
            <div className={styles.modalActions}>
              <button
                className={styles.saveButton}
                onClick={() => createDocumentTemplate()}
              >
                {loading ? (
                  <UseLoading height={20} width={20} marginTop={0} />
                ) : (
                  "Save"
                )}
              </button>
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
