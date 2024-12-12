import React, { useState, useContext } from "react";
import { useLocation } from "react-router-dom"; 
import styles from "../styles/SubmittedRequirements.module.css";
import MyCoursesCSS from "../styles/MyCourses.module.css";
import SetDocumentsCSS from "../styles/SetDocuments.module.css"
import LoginCSS from "../styles/Login.module.css";
import { IoClose } from "react-icons/io5";
import {
  FaExclamationCircle,
  FaCheckCircle,
  FaQuestionCircle,
} from "react-icons/fa";

import { AuthContext } from "./Faculty_UI";
import NoRecordsFound from '../hooks/useNoRecordsFound';
import { useOpenDocument } from '../hooks/usePreviewDocument';
import { useFormatDate } from '../hooks/useFormatDate';

import { ToastContainer } from "react-toastify";
import { useToastMessage } from "../hooks/useToastMessage";
import { useConfirmation } from "../hooks/useConfirmation";
import UseLoading from "../hooks/useLoading";



import { useFetchSetDocuments } from "../hooks/set-documents/useFetchSetDocuments";

function OtherSubmittals() {
  const location = useLocation();
  let { document = [] } = location.state || {};

  const { id } = useContext(AuthContext) || {};
  const { otherDocuments, refetchSetDocuments, documentsLoading } = useFetchSetDocuments(id)
  const { showSubmitDocument, showResubmitDocument } = useConfirmation()
  const { notify } = useToastMessage()

  const [ submittalsComment, setSubmittalsComment ] = useState([])

  const { setdocumentPath } = useOpenDocument();
  const [file, setFile] = useState(null);
  const [chooseFileId, setchooseFileId] = useState();
  const [loadingDocumentId, setLoadingDocumentId] = useState(null); 
 
  const { formatDate } = useFormatDate();

  const [isModalViewComment, setisModalViewComment ] = useState(false)

  const filteredDocumentsData = otherDocuments;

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

  const handleFileChange = (e, idx) => {
    setFile(e.target.files[0]);
    setchooseFileId(idx);
  };

  const handleSubmit = async (idx) => {
    if (!file) {
      notify("error","Please select a file to upload");
      return;
    }

    const dataToBePost = { 
      id, 
      document_id: idx,
      file 
    };

    const formData = new FormData();
    Object.entries(dataToBePost).forEach(([key, value]) => {
      formData.append(key, value);
    });

    const dialog = await showSubmitDocument()  

    if(dialog){

        try {
          setLoadingDocumentId(idx); 
          const response = await fetch('http://127.0.0.1:8000/api/faculty/documentViewer', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            },
            body: formData
          });

          const data = await response.json();

          switch (response.status) {
            case 201:
              const success = JSON.stringify(data.message);      
              await refetchSetDocuments();
            
              break;
            case 422:
              const unprocessed = JSON.stringify(data.error.user_id || data.error.document_name || data.error.file);
              notify("error", unprocessed.substring(1, unprocessed.length - 1));
              break;
            case 500:
              const internal_error = JSON.stringify(data.error);
              notify("error", internal_error.substring(1, internal_error.length - 1));
              break;
            default:
              break;
          }
        } catch (err) {
          console.error("Error uploading file", err);
        } finally {
          setLoadingDocumentId(null); 
        }
      }
  };

  const handleResubmit = async (idx, submittalsIndex) => {
    const dialog = await showResubmitDocument()  

    if(dialog){
      try {
        setLoadingDocumentId(idx);
        const dataToBePost = { 
          id, 
          document_id: idx,
          file 
        };
  
        const formData = new FormData();
        Object.entries(dataToBePost).forEach(([key, value]) => {
          formData.append(key, value);
        });
  
        const response = await fetch(`http://127.0.0.1:8000/api/faculty/documentViewer/${submittalsIndex}`, {
          method: 'POST', 
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            },
          body: formData
        });
  
        const data = await response.json();
  
        switch (response.status) {
          case 200:
            await refetchSetDocuments();
           
            break;
          case 422:
            const unprocessed = JSON.stringify( data.error.file );
            notify('error', unprocessed.substring(1, unprocessed.length - 1));
            break;
          case 500:
            const internal_error = JSON.stringify(data.error);
            notify("error",internal_error.substring(1, internal_error.length - 1));
            break;
          default:
            break;
        }
      } catch (error) {
        console.error("Error uploading file", error);
      } finally {
        setLoadingDocumentId(null); 
      }
    }
   
  };

  const handleClickModalViewResubmit = (document) => {
    setSubmittalsComment(document)
    setisModalViewComment(true)
  }

  // 10 - seconds, reminder for other documents will automatically cleared
  setInterval(()=>{
    if(document.length > 0){
      document = [] 
    }
  }, 10000)

  if(documentsLoading) return <UseLoading/>
 
  return (
    <div className={MyCoursesCSS["course-list"]}> 
  
      <div className={MyCoursesCSS["course-document-cards"]}>
        {filteredDocumentsData.length <= 0 ? <NoRecordsFound /> : 
          ( document.length > 0 ? 
            filteredDocumentsData.filter(val => val.document_name === document) : 
            filteredDocumentsData
          ).map((document, index) => (
            <div key={index} className={MyCoursesCSS["document-card"]}>
              <div className={MyCoursesCSS["top-card"]}>
                <div className={MyCoursesCSS["top-left-card"]}>
                  <h1>{document.document_name}</h1>
                  <p>{document.document_description}</p>
                  <p>
                    <span>
                      <b>Acceptable File Format: </b>
                    </span>
                    {document.file_format}
                  </p>
                  <p>
                    <span>
                      <b>Due Date: </b>
                    </span>
                    {formatDate(document.due_date)}
                  </p>

                  <p>
                    <span>
                      <strong>Limit Size: </strong>
                    </span>
                    <strong>(</strong> 50MB <strong>)</strong>
                  </p>

                </div>
                <div className={MyCoursesCSS["top-right-card"]}>
                  {document.submittals?.length > 0 ? 
                    getStatusIcon(document.submittals?.map(val => val.status).toString()) : 
                    <FaExclamationCircle className={MyCoursesCSS['danger']} />
                  }
                </div>
              </div>

              <div className={MyCoursesCSS["mid-card"]}>
                {document.submittals?.map(val => val.status).toString() === 'submitted' ? '' : 
                  <div className={MyCoursesCSS["mid-card-container"]}>
                    {document.submittals?.some(val => val.status === 'approved') && (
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

                    {!document.submittals?.map(val => val.status).toString() && 
                      <input 
                        type="file" 
                        onChange={(e) => handleFileChange(e, document.id)} 
                        required 
                      />
                    }

                    {document.submittals?.map(val => val.status).toString() === 'resubmission' &&
                      <input 
                        type="file" 
                        onChange={(e) => handleFileChange(e, document.id)} 
                        required 
                      />
                    }
                  </div>
                }

                {document.submittals?.some(dStatus => dStatus.status === 'resubmission') ? (
                  !file ? (
                    <>
                     <button 
                        style={{ backgroundColor: '#007bff', marginRight: '10px'}}
                        className={MyCoursesCSS["submit-file-button"]} 
                        onClick={() => handleClickModalViewResubmit(document)}>
                            View Comment
                      </button>

                      <button className={MyCoursesCSS["disabled"]} disabled>
                      {loadingDocumentId === document.id ? <div className={LoginCSS["spinner"]} /> : "Resubmit"}
                    </button>
                    </>
                   
                  ) : (
                      <button
                        className={MyCoursesCSS["resubmit-file-button"]}
                        onClick={() => handleResubmit(document.id, document.submittals?.map(val => val.id))}
                        disabled={loadingDocumentId === document.id}
                      >
                        {loadingDocumentId === document.id ? <div className={LoginCSS["spinner"]} /> : "Resubmit"}
                      </button>
                  )
                ) : (
                  document.submittals?.some(dStatus => dStatus.status !== 'submitted' || 'approved') ? '' : (
                    <>
                      {!file || chooseFileId !== document.id ? (
                        <button className={MyCoursesCSS["disabled"]} disabled>
                          {loadingDocumentId === document.id ? <div className={LoginCSS["spinner"]} /> : "Submit"}
                        </button>
                      ) : (
                        <button key={document.id} className={MyCoursesCSS["submit-file-button"]} onClick={() => handleSubmit(document.id)}
                        disabled={loadingDocumentId === document.id}>
                          {loadingDocumentId === document.id ? <div className={LoginCSS["spinner"]} /> : "Submit"}
                        </button>   
                      )}
                    </>
                  )
                )}
              </div>
              <div
                className={MyCoursesCSS["bottom-card"]}
              >
                <div>
                  <h4>
                    <span>Assigned By:</span> {document.assigned_by}
                  </h4>
                  <p>
                    <span>Posted Date:</span> {formatDate(document.assigned_date)}
                  </p>
                </div>
              </div>

            </div>
        ))}

        {isModalViewComment && (
          <div className={SetDocumentsCSS.modal}>
            
              <div className={SetDocumentsCSS.modalContent}> 
                  <IoClose
                    className={styles.modalClose}
                    onClick={()=>setisModalViewComment(false)}
                  />
               
                  <label>Comment:</label>
                    <textarea 
                      className={MyCoursesCSS["comment-form"]} 
                      value={submittalsComment.submittals.map(val => val.resubmission_message).join("\n")} 
                      readOnly 
                    />
              </div>

        </div>
       
        )}
      </div>
      <ToastContainer/>
    </div>  
  );
};

export default OtherSubmittals;
