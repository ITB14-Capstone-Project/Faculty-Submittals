import React, { useState, useContext } from "react";
import axios from 'axios';
import styles from "../styles/SubmittedRequirements.module.css";
import mayCSS from "../styles/ManageAcademicYear.module.css";
import MyCoursesCSS from "../styles/MyCourses.module.css";
import { IoSearch } from "react-icons/io5";
import {
  FaExclamationCircle,
  FaCheckCircle,
  FaQuestionCircle,
  FaTrash,
} from "react-icons/fa";
import { AuthContext } from "../minor_class/Faculty_UI";

const DocumentViewer = ({ documents, onBack, selectedCourse }) => {
  const { id, role } = useContext(AuthContext);
  const formatDate = (dateString) => {
    const date = new Date(dateString); // Convert string to Date object
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long", // Full month name (e.g., "September")
      day: "numeric", // Numeric day (e.g., "30")
    });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'submitted' :
        return <FaCheckCircle className={MyCoursesCSS['check']} />;
      case 'not yet submitted':
        return <FaExclamationCircle className={MyCoursesCSS['danger']} />;
      case 'resubmission':
        return <FaQuestionCircle className={MyCoursesCSS['resubmit']} />;
      default:
        return null;
    }    
  };

  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("submitted"); // Set default status
  const [flag, setFlag] = useState("new"); // Set default flag

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a file to upload");
      return;
    }

    // Create form data
    const formData = new FormData();
    formData.append("user_id", id); // You should provide the user's ID
    formData.append("submitted_by", role);
    formData.append("course_code", selectedCourse);
    formData.append("status", status); // Submission status
    formData.append("flag", flag); // New or old

    // Append the actual file
    formData.append("file", file);

    try {
      const response = await axios.post("http://127.0.0.1:8000/api/admin/submittals", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        body:formData 
        
      });

      console.log("File uploaded successfully", response.data);
    } catch (error) {
      console.error("Error uploading file", error);
    }
  };

  return (
  <> 

      <button onClick={onBack} className={`${mayCSS.button} ${mayCSS.back}`}>
        Back
      </button>

      <div className={MyCoursesCSS["course-document-cards"]}>
        {documents.map((document, index) => (
          <div key={index} className={MyCoursesCSS["document-card"]}>
            <div className={MyCoursesCSS["top-card"]}>
              <div className={MyCoursesCSS["top-left-card"]}>
                <h1>{document.document_name}</h1>
                <p>{document.document_description}</p>
                <p>
                  <span>
                    <b>Required Filename: </b>
                  </span>
                  {document.file_format}
                </p>
                <p>
                  <span>
                    <b>Due Date: </b>
                  </span>
                  {document.due_date}
                </p>
              </div>
              <div className={MyCoursesCSS["top-right-card"]}>
                {<FaExclamationCircle className={MyCoursesCSS["danger"]} />}
              </div>
            </div>
          
            <form className={MyCoursesCSS["mid-card"]} onSubmit={handleSubmit}>
           
                <input 
                  className={MyCoursesCSS['course-document-cards']} 
                  type="file" 
                  onChange={handleFileChange} 
                  required 
                />

              <button className = {MyCoursesCSS["submit-file-button"]}type="submit">Submit</button>
            </form>

            <div className={MyCoursesCSS["bottom-card"]}>
              <h4>
                <span>Assigned By:</span> {document.assigned_by}
              </h4>
              <p>
                <span>Posted Date:</span> {formatDate(document.assigned_date)}
              </p>
            </div>
          </div>
        ))}
      </div>
  </>  
  );
};

export default DocumentViewer;
