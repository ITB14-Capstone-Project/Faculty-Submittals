import React, { useState, useContext, useEffect } from "react";
import styles from "../styles/SubmittedRequirements.module.css";
import mayCSS from "../styles/ManageAcademicYear.module.css";
import MyCoursesCSS from "../styles/MyCourses.module.css";
import LoginCSS from '../styles/Login.module.css';
import { IoSearch } from "react-icons/io5";
import {
  FaExclamationCircle,
  FaCheckCircle,
  FaQuestionCircle,
  FaFileAlt,
  FaTrash,
} from "react-icons/fa";
import { AuthContext } from "./Faculty_UI";
import NoRecordsFound from '../hooks/useNoRecordsFound';
import { useOpenDocument } from '../hooks/usePreviewDocument'
import { useFormatDate } from '../hooks/useFormatDate'

const DocumentViewer = ({ documents, onBack, selectedDocument, selectedCourse, refetchAssignedDocuments  }) => {
  const { setdocumentPath } = useOpenDocument()
  const [ loading, setLoading ] = useState(false);
  const { id } = useContext(AuthContext);
  const { formatDate } = useFormatDate()

  const  filteredDocumentsData = documents.filter(val=>val.teaching_load.user_id === id);

  // const formatDate = (dateString) => {
  //   const date = new Date(dateString); 
  //   return date.toLocaleDateString("en-US", {
  //     year: "numeric",
  //     month: "long",
  //     day: "numeric",
  //   });
  // };
  const getStatusIcon = (status) => {
    switch (status) {
      case 'submitted':
        return (
          <>
            <p className={MyCoursesCSS["approval-text"]}>Subject for Approval</p> 
            <FaCheckCircle className={MyCoursesCSS['check']} />
          </>
        );
      case 'approved':
        return <FaCheckCircle className={MyCoursesCSS['check']} />;
      case 'resubmission':
        return <FaQuestionCircle className={MyCoursesCSS['resubmit']} />;
      default:
        return <FaExclamationCircle className={MyCoursesCSS['danger']} />;
    }
  };
  

  const [file, setFile] = useState(null);
  let [ chooseFileId, setchooseFileId ] = useState();
  
  const handleFileChange = (e, idx) => {
    setFile(e.target.files[0])
    setchooseFileId(idx)

  };

  const handleSubmit = async (idx) => {

    if (!file) {
      alert("Please select a file to upload");
      return;
    }
    const dataToBePost = { 
        id, 
        course: selectedCourse,
        document_id: idx,
        file ,
      }
      
    const formData = new FormData();
    Object.entries(dataToBePost).forEach(([keys,values])=>{
      formData.append(keys, values);
    });
      
    try{
       setLoading(true)
          const response = await fetch('http://127.0.0.1:8000/api/faculty/documentViewer', {
            method: 'POST',
              body: formData
          });

          const data = await response.json();

          switch(response.status){
            case 201:
              const success = JSON.stringify(data.message)
              alert( success.substring(1,success.length-1));
              await refetchAssignedDocuments();
              break;
            case 422:
              const unprocessed = JSON.stringify(data.message.user_id || data.message.document_name )
            alert( unprocessed.substring(1,unprocessed.length-1));
            break;
            case 500:
              const internal_error = JSON.stringify(data.error)
            alert( internal_error.substring(1,internal_error.length-1));
            default:
              break;    
          }

      }catch(err){
        console.error("Error uploading file", err);
      }finally{
        setLoading(false)
      }
  };

  const handleResubmit = async (idx, submittalsIndex) =>{
    try{
      setLoading(true)

      const dataToBePost = { 
        id, 
        course: selectedCourse,
        document_id: idx,
        file ,
      }
      
    const formData = new FormData();
    Object.entries(dataToBePost).forEach(([keys,values])=>{
      formData.append(keys, values);
    });
      const response = await fetch(`http://127.0.0.1:8000/api/faculty/documentViewer/${submittalsIndex}`, {
        method: 'POST',
          body: formData
      });

      const data = await response.json();

      switch(response.status){
        case 200:
          const success = JSON.stringify(data.message)
          alert( success.substring(1,success.length-1));
          await refetchAssignedDocuments();
          break;
        case 422:
          const unprocessed = JSON.stringify(data.message.user_id || data.message.document_name )
         alert( unprocessed.substring(1,unprocessed.length-1));
         break;
        case 500:
          const internal_error = JSON.stringify(data.error )
         alert( internal_error.substring(1,internal_error.length-1));
        default:
          break;    
      }
      
    } catch (error) {
      console.error("Error uploading file", error);
    }finally{
      setLoading(false)
    }
  }

  return (
  <div className={MyCoursesCSS["course-list"]}> 

      <button onClick={onBack} className={`${mayCSS.button} ${mayCSS.back}`}>
        Back
      </button>

      <div className={MyCoursesCSS["course-document-cards"]}>
        {filteredDocumentsData.length <= 0 ? <NoRecordsFound/> : 
          (selectedDocument ? 
            filteredDocumentsData.filter(val => val.document_name === selectedDocument) : 
            filteredDocumentsData
          ).map((document, index) => (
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
                  {formatDate(document.due_date)}
                </p>
              </div>
              <div className={MyCoursesCSS["top-right-card"]}>
                {document.submittals?.length > 0  ?  getStatusIcon(document.submittals?.map(val=>val.status).toString()) 
                 :<FaExclamationCircle className={MyCoursesCSS['danger']} /> 
                 }
              </div>
            </div>
          
            <div className={MyCoursesCSS["mid-card"]}>

            {document.submittals?.map(val=>val.status).toString() === 'submitted' ? '' :
                  <div className={MyCoursesCSS["mid-card-container"]}>

                  {document.submittals?.some(val => val.status === 'approved' )   && (
                    <a 
                      href="" 
                      onClick={(e) => {
                        e.preventDefault();
                        setdocumentPath(document.submittals.map(path => path.document_path));
                      }}
                    >
                     {document.submittals.map(path => path.document_name)}
                    </a>
                  )}

                
                  {!document.submittals?.map(val=>val.status).toString() && 
                        <input 
                        type="file" 
                        onChange={(e)=>handleFileChange(e,document.id)} 
                        required 
                      />
                  }

                  {document.submittals?.map(val=>val.status).toString() ==='resubmission' &&
                          <input 
                          type="file" 
                          onChange={(e)=>handleFileChange(e,document.id)} 
                          required 
                        />
                  }


                  
                  </div>
              }
              {document.submittals?.some(dStatus => dStatus.status === 'resubmission') ? (

                  !file ? (
                    <button className={MyCoursesCSS["disabled"]} disabled>
                       {loading ? <div className={LoginCSS["spinner"]} /> : "Resubmit"}
                    </button>
                    
                  ) : (
                    <button
                      className={MyCoursesCSS["resubmit-file-button"]}
                      onClick={() => handleResubmit(document.id , document.submittals?.map(val=>val.id))}
                    >
                        {loading ? <div className={LoginCSS["spinner"]} /> : "Resubmit"}
                    </button>
                  ) 
              ) : (
                document.submittals?.some(dStatus => dStatus.status !== 'submitted' || 'approved' ) ? ''
                 : (  <>
                  {!file ||  chooseFileId !== document.id ? (
                    <button className={MyCoursesCSS["disabled"]} disabled>
                       {loading ? <div className={LoginCSS["spinner"]} /> : "Submit"}
                    </button>
                  ) : (
                    
                    <button key={document.id} className={MyCoursesCSS["submit-file-button"]} onClick={() => handleSubmit(document.id)}>
                          {loading ? <div className={LoginCSS["spinner"]} /> : "Submit"}
                    </button>   
                   
                  )}
                </>)
              )}


             
            </div>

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
  </div>  
  );
};

export default DocumentViewer;
