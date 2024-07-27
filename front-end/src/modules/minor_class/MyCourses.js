import React, { useState } from 'react';
import MyCoursesCSS from '../styles/MyCourses.module.css';
import { IoSearch } from "react-icons/io5";
import { FaExclamationCircle, FaCheckCircle, FaQuestionCircle, FaTrash } from "react-icons/fa"; 

const CoursesList = () => {

  const navcourse =  JSON.parse(localStorage.getItem('course'));
  const [documentList,  setDocumentList] = useState([
    {
      courseCode: 'CCS112',
      courseDescription: 'Application Development and Emerging Technologies',
      documents:[ 
        { attachedFile: null , requiredFilename: 'OBTLP-CCS112-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'OBTLP', duedate: 'May 25, 2024', status: 'Not Yet Submitted' },
        { attachedFile: null , requiredFilename: 'Exam-CCS112-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Exam', duedate: 'May 26, 2024', status: 'Submitted' },
        { attachedFile: null , requiredFilename: 'Quizzes-CCS112-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Quizzes', duedate: 'May 27, 2024', status: 'Not Yet Submitted' },
        { attachedFile: null , requiredFilename: 'Learning-Materials-CCS112-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Learning Materials', duedate: 'May 28, 2024', status: 'Submitted' },
        { attachedFile: null , requiredFilename: 'Portfolio-CCS112-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Portfolio', duedate: 'May 29, 2024', status: 'Resubmission' }
       ]
    },
    {
      courseCode: 'CCS113',
      courseDescription: 'Information Assurance and Security',
      documents:[ 
        { attachedFile: null , requiredFilename: 'OBTLP-CCS113-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'OBTLP', duedate: 'May 25, 2024', status: 'Not Yet Submitted' },
        { attachedFile: null , requiredFilename: 'Exam-CCS113-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Exam', duedate: 'May 26, 2024', status: 'Submitted' },
        { attachedFile: null , requiredFilename: 'Quizzes-CCS113-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Quizzes', duedate: 'May 27, 2024', status: 'Not Yet Submitted' },
        { attachedFile: null , requiredFilename: 'Learning-Materials-CCS113-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Learning Materials', duedate: 'May 28, 2024', status: 'Submitted' },
        { attachedFile: null , requiredFilename: 'Portfolio-CCS113-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Portfolio', duedate: 'May 29, 2024', status: 'Resubmission' }
       ]
    },
    {
      courseCode: 'ITEW4',
      courseDescription: 'Responsive Web Design',
      documents:[ 
        { attachedFile: null , requiredFilename: 'OBTLP-ITEW4-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'OBTLP', duedate: 'May 25, 2024', status: 'Not Yet Submitted' },
        { attachedFile: null , requiredFilename: 'Exam-ITEW4-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Exam', duedate: 'May 26, 2024', status: 'Submitted' },
        { attachedFile: null , requiredFilename: 'Quizzes-ITEW4-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Quizzes', duedate: 'May 27, 2024', status: 'Not Yet Submitted' },
        { attachedFile: null , requiredFilename: 'Learning-Materials-ITEW4-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Learning Materials', duedate: 'May 28, 2024', status: 'Submitted' },
        { attachedFile: null , requiredFilename: 'Portfolio-ITEW4-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Portfolio', duedate: 'May 29, 2024', status: 'Resubmission' }
       ]
    },
   
  ]);

  const handleAttachFile = (event, index, courseCode) => {
    const newFile = event.target.files[0]; 
  
    setDocumentList(documentList.map(course => {
      if (course.courseCode === courseCode) {
        return {
          ...course,
          documents: course.documents.map((doc, fileIndex) =>
            fileIndex === index ? { ...doc, attachedFile: newFile } : doc
          )
        };
      }
      return course;
    }));
  };
  
  
  
  const handleClearFile = (index, courseCode) => {
    const dialog = window.confirm('Are you sure you want to remove this file?');
  
    if (dialog) {
      alert('Successfully removed!');
      setDocumentList(documentList.map(course => {
        if(course.courseCode === courseCode){
          return {
            ...course,
            documents: course.documents ? course.documents.map((attachedFile, fileIndex) =>
              index === fileIndex ? { ...attachedFile, attachedFile: null } : attachedFile
            ) : []
        }  
      }
      return course;
    }));
    }
  };
  

  const handleSubmitFile = (event, i, courseCode) => {
    const file = event.target.files ? event.target.files[0] : '';
  
    setDocumentList(documentList.map(course => {
      if (course.courseCode === courseCode) {
        return {
          ...course,
          documents: course.documents ? course.documents.map((doc, index) =>
            index === i ? { ...doc, status: 'Submitted', attachedFile: file } : doc
          ) : []
        };
      }
        return course;   
    }));
  };
  

  const [searchDocument, setSearchDocument] = useState('');

  const filteredDocumentList = (documents) => {
    return documents.filter(doc => {
      return Object.values(doc).some(value => 
        value != null && 
        value.toString().toLowerCase().includes(searchDocument.toLowerCase())
      );
    });
  };
  

  const findCourse = documentList.find(course => course.courseCode ===  navcourse.courseCode ) || { documents: [] };
  const findCourseDocumentList = findCourse.documents;
  const documents = filteredDocumentList(findCourseDocumentList);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Submitted':
        return <FaCheckCircle className={MyCoursesCSS['check']} />;
      case 'Not Yet Submitted':
        return <FaExclamationCircle className={MyCoursesCSS['danger']} />;
      case 'Resubmission':
        return <FaQuestionCircle className={MyCoursesCSS['resubmit']} />;
      default:
        return null;
    }
  };

  return (
    <div className={MyCoursesCSS['course-list']}>
      <div className={MyCoursesCSS['search-course-list']}>
        <IoSearch className={MyCoursesCSS['magnify-search']} />
        <input 
          type='text' 
          placeholder='Search'
          value={searchDocument}
          onChange={e => setSearchDocument(e.target.value)}
        />
      </div>
      <div className={MyCoursesCSS['course-list-header']}>
        <h1>{navcourse.courseCode}</h1>
        <h3>{navcourse.description}</h3>
      </div>
      <div className={MyCoursesCSS['course-document-cards']}>
        {documents.map((document, i) => (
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
            
            {document.status !== 'Submitted' && (
              <>
                <div className={MyCoursesCSS['mid-card']}>
                  <input  
                    value={document.attachedFile ? `\t${document.attachedFile.name}` : ''} 
                    type='text'  
                    placeholder='Your file will show here...' 
                    disabled
                  />
                  {document.attachedFile ? (
                    <>
                      {document.status !== 'Submitted' && (
                        <>
                          <button 
                            className={MyCoursesCSS['delete-file-button']}
                            onClick={() => handleClearFile(i, navcourse.courseCode)}
                          >
                            <FaTrash style={{display: 'flex', alignItems: 'center'}} />
                          </button>
                          <button 
                            className={document.status === 'Resubmission' ? MyCoursesCSS['resubmit-file-button'] : MyCoursesCSS['submit-file-button']}
                            onClick={(e) => handleSubmitFile(e, i, navcourse.courseCode)}
                          >
                            {document.status === 'Resubmission' ? 'Resubmit' : 'Submit'}
                          </button>
                        </>
                      )}
                    </>
                  ) : (
                    <label className={MyCoursesCSS['mid-card-button']}>
                      Choose File  
                      <input 
                        type='file' 
                        onChange={(e) => handleAttachFile(e, i, navcourse.courseCode)}                
                      />
                    </label>
                  )}
                </div>
              </>
            )}
              
            <div className={MyCoursesCSS['bottom-card']}>
              <h4><span>Assigned By:</span> {document.assignedBy}</h4>
              <p><span>Posted Date:</span> {document.postedDate}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoursesList;
