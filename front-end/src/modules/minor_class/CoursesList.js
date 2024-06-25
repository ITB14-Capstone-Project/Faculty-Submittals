import React, { useState } from 'react';
import '../styles/CourseList.css';
import { IoSearch } from "react-icons/io5";
import { FaExclamationCircle, FaCheckCircle, FaQuestionCircle } from "react-icons/fa"; 

const CoursesList = () => {

  const documentList = [
    { requiredFilename: 'OBTLP-CCS112-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'OBTLP', duedate: 'May 25, 2024', status: 'Not Yet Submitted' },
    { requiredFilename: 'Exam-CCS112-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Exam', duedate: 'May 26, 2024', status: 'Submitted' },
    { requiredFilename: 'Quizzes-CCS112-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Quizzes', duedate: 'May 27, 2024', status: 'Not Yet Submitted' },
    { requiredFilename: 'Learning-Materials-CCS112-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Learning Materials', duedate: 'May 28, 2024', status: 'Submitted' },
    { requiredFilename: 'Portfolio-CCS112-Cartagenas', postedDate: '1 day ago', assignedBy: 'Department Chair', document: 'Portfolio', duedate: 'May 29, 2024', status: 'Resubmission' }, // Example of 'Resubmission' status
  ];

  const [searchDocument, setSearchDocument] = useState('');

  const filteredDocumentList = documentList.filter(data => {
    return Object.values(data).some(value =>
      value.toString().toLowerCase().includes(searchDocument.toLowerCase())
    );
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Submitted':
        return <FaCheckCircle className='check' />;
      case 'Not Yet Submitted':
        return <FaExclamationCircle className='danger' />;
      case 'Resubmission':
        return <FaQuestionCircle className='resubmit' style={{color: 'rgb(59, 130, 241)', fontSize: '2rem'}}/>;  
      default:
        return '';
    }
  };

  return (
    <div className='course-list'>
      <div className='search-course-list'>
        <input 
          type='text' 
          placeholder='Search'
          value={searchDocument}
          onChange={e => {setSearchDocument(e.target.value)}}
        />
        <IoSearch style={{'fontSize': '1.5rem'}}/>
      </div>
      <div className='course-list-header'>
        <h1>CCS112</h1>
        <h3>Applications Development and Emerging Technologies</h3>
      </div>
      <div className='course-document-cards'>
        {
          filteredDocumentList.map((document, i) => (
            <div className='document-card' key={i}>
              <div className='top-card'>
                <div className='top-left-card'>
                  <h1>{document.document}</h1>
                  <p><span><b>Required Filename:</b></span> {document.requiredFilename}</p>  
                  <p><span><b>Due Date:</b></span> {document.duedate}</p>  
                </div>
                <div className='top-right-card'>
                  {getStatusIcon(document.status)}
                </div>
              </div>
              <div className='mid-card'>
                <input type='text' placeholder='Your file will show here...' disabled/>
                <button>Choose File</button>
              </div>
              <div className='bottom-card'>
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
