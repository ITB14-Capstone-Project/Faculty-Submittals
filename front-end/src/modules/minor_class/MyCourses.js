import React, { useState } from 'react';
import MyCoursesCSS from '../styles/MyCourses.module.css';
import { IoSearch } from "react-icons/io5";
import { FaExclamationCircle, FaCheckCircle, FaQuestionCircle, FaTrash  } from "react-icons/fa"; 

const CoursesList = (props) => {

  const [documentList,  setDocumentList] = useState([
    { requiredFilename: 'OBTLP-CCS112-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'OBTLP', duedate: 'May 25, 2024', status: 'Not Yet Submitted' },
    { requiredFilename: 'Exam-CCS112-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Exam', duedate: 'May 26, 2024', status: 'Submitted' },
    { requiredFilename: 'Quizzes-CCS112-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Quizzes', duedate: 'May 27, 2024', status: 'Not Yet Submitted' },
    { requiredFilename: 'Learning-Materials-CCS112-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Learning Materials', duedate: 'May 28, 2024', status: 'Submitted' },
    { requiredFilename: 'Portfolio-CCS112-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Portfolio', duedate: 'May 29, 2024', status: 'Resubmission' }, 
  ]);

  const [submittedFile, setSubmittedFile] = useState({});

  const handleAttachFile = (event, index) => {
    const file = event.target.files[0];
    setSubmittedFile(prevState => ({
      ...prevState,
      [index]: file,
    }));
  }

  const handleClearFile = (index) => {

    const dialog = window.confirm('Are you Sure you want to remove?');

    if(dialog){
      alert('Successfully removed!');
    } else {
      return;
    }
    
    setSubmittedFile(prevState => {
      const newState = { ...prevState };
      delete newState[index];
      return newState;
    });
  }
  const handleSubmitFile = (i) => {
    const updatedDocumentList = documentList.map((item, index) => {
      if (index === i) {
        return {
          ...item,
          status: 'Submitted',
        };
      }
      return item;
    });
  
    setDocumentList(updatedDocumentList);
  };
  

  const [searchDocument, setSearchDocument] = useState('');

  const filteredDocumentList = documentList.filter(data => {
    return Object.values(data).some(value =>
      value.toString().toLowerCase().includes(searchDocument.toLowerCase())
    );
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Submitted':
        return <FaCheckCircle className={MyCoursesCSS['check']} />;
      case 'Not Yet Submitted':
        return <FaExclamationCircle className={MyCoursesCSS['danger']} />;
      case 'Resubmission':
        return <FaQuestionCircle className={MyCoursesCSS['resubmit']}/>;  
      default:
        return '';
    }
  };

  return (
    <div className={MyCoursesCSS['course-list']}>
      <div className={MyCoursesCSS['search-course-list']}>
      <IoSearch className={MyCoursesCSS['magnify-search']}/>
        <input 
          type='text' 
          placeholder='Search'
          value={searchDocument}
          onChange={e => {setSearchDocument(e.target.value)}}
        />
       
      </div>
      <div className={MyCoursesCSS['course-list-header']}>
        <h1>CCS112</h1>
        <h3>Applications Development and Emerging Technologies</h3>
      </div>
      <div className={MyCoursesCSS['course-document-cards']}>
        {
          filteredDocumentList.map((document, i) => (
            <div className={MyCoursesCSS['document-card']} key={i}>
              <div className={MyCoursesCSS['top-card']}>
                <div className={MyCoursesCSS['top-left-card']}>
                  <h1>{document.document}</h1>
                  <p><span><b>Required Filename:</b></span> {document.requiredFilename}</p>  
                  <p><span><b>Due Date:</b></span> {document.duedate}</p>  
                </div>
                <div className={MyCoursesCSS['top-right-card']}>
                  {getStatusIcon(document.status)}
                </div>
              </div>
            
              {document.status !== 'Submitted' ? 
              (<>
                <div className={MyCoursesCSS['mid-card']}>
       
                <input value={submittedFile[i] ? `\t${submittedFile[i].name}` : ''} 
                       type='text'  
                       placeholder='Your file will show here...' 
                       disabled/>

                      {submittedFile[i] ? document.status !== 'Submitted' &&  (<>
                              <button 
                                className={MyCoursesCSS['delete-file-button']}
                                onClick={() => handleClearFile(i)}
                              >
                                <FaTrash style={{display : 'flex', alignItems : 'center'}} />
                                  </button>  

                                  <button 
                                      className={document.status === 'Resubmission' ? MyCoursesCSS['resubmit-file-button'] : MyCoursesCSS['submit-file-button']}
                                      onClick={() => handleSubmitFile(i)}
                                  >
                                      {document.status === 'Resubmission' ? 'Resubmit' : 'Submit'}
                                    </button>         
                      </>) :
                            <label className={MyCoursesCSS['mid-card-button']}>
                            Choose File  
                              <input 
                                  type='file' 
                                  onChange={(e)=> handleAttachFile(e,i)}                
                                />
                            </label>
                            }
                  </div>
                           
              </>) : ''
             }
              
              <div className={MyCoursesCSS['bottom-card']}>
                <h4><span>Assigned By:</span> {document.assignedBy}</h4>
                <p><span>Posted Date:</span> {document.postedDate}</p>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
};

export default CoursesList;
