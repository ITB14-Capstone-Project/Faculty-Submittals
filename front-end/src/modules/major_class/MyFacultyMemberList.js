import React, { useState} from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';


import '../styles/MyFacultyMemberList.css';

const MyFacultyMemberList = () => {
  const [showModal, setShowModal] = useState(false);
  const [comment, setComment] = useState('');

  const handleOpenModal = () => {
     setShowModal(true);  
  }

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleSubmitComment = () => {
    if (!comment) {
      alert('Please input a comment first!');
      return;
    }
    
    let confirmMessage = window.confirm("Are you sure you want to resubmit the file?");
    if (confirmMessage) {
      alert('Resubmit successfully!');
      setComment('');
      handleCloseModal();
    }
  };

  const documentList = [
    { file: '', requiredFilename: 'OBTLP', duedate: 'May 25, 2024', status: 'Not Yet Submitted' },
    { file: 'Exam', requiredFilename: 'Exam', duedate: 'May 26, 2024', status: 'Submitted' },
    { file: '', requiredFilename: 'Quizzes', duedate: 'May 27, 2024', status: 'Not Yet Submitted' },
    { file: 'Learning Materials', requiredFilename: 'Learning Materials', duedate: 'May 28, 2024', status: 'Submitted' },
    { file: '', requiredFilename: 'Portfolio', duedate: 'May 29, 2024', status: 'Not Yet Submitted' },
  ];

  return (
    <div className="faculty-member-list"> 
      <div className='faculty-member-list-header'>
        <h1>Lander Pelagio</h1>
      </div>
      <div>
     
        <table id='MyFacultyMemberlist-table'>
          <thead>
            <tr>
              <th>Document</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {documentList.map((document, index) => (
              <tr key={index}>
                <td>
                  <span className={document.file ? 'has-attach' : 'no-attach'}>
                    {document.file ? <a href='/'>{`${document.file}.pdf`}</a> : <i>No Attach File</i>}
                  </span>
                </td>
                <td>
                  <button className='approve-document' onClick={() => {
                    let confirmMessage = window.confirm("Are you sure you want to approve the file?");
                    if (confirmMessage) {
                      alert('Approved successfully!');
                    }
                  }}>Approve Document</button>
                  <button className='request-resubmission' onClick={handleOpenModal}>Request Resubmission</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
                       
      </div>
      {showModal && (
        <div className="faculty-member-list-modal">
          <div className="faculty-member-list-modal-content">
            <span className="faculty-member-list-close" onClick={handleCloseModal}>&times;</span>
            <h2>Reason for Resubmission</h2>
            <textarea
              className='faculty-member-list-modal-text-area'
              placeholder="Add your reason here..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <button className="faculty-member-list-reject-document-modal" onClick={handleSubmitComment}>Resubmit</button>
          </div>
        </div>
      )}
     <Link to='/admin/my-faculty-members'> 
     
        <button id='MyFacultyMemberList-back-button'>
        <FaArrowLeft/> Back</button>
      </Link>
                
       
    </div>
  );
};

export default MyFacultyMemberList;
