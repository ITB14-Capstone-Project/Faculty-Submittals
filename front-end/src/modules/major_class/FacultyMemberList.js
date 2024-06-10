import React, { useState } from 'react';
import '../styles/CourseList.css';

const FacultyMemberList = () => {
  const [showModal, setShowModal] = useState(false);
  const [comment, setComment] = useState('');

  const handleOpenModal = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleSubmitComment = () => {
    let prompMessage = window.confirm("Are you sure you want to reject file?");
   
    if(prompMessage)
      {
        alert('Rejected successfully!'); 
        setComment('');
        handleCloseModal();
      }
      else 
      {
        return;
      }    
  
  };

  const handleRequestDocument = () => {
    let prompMessage = window.confirm("Are you sure you want to request for resubmission?");
   
    if(prompMessage)
      {
        alert('Document request for resubmit!');

      }
      else 
      {
        return;
      }    
  };

  const documentList = [
    {file: '', requiredFilename: 'OBTLP', duedate: 'May 25, 2024', status: 'Not Yet Submitted'},
    {file: 'Exam', requiredFilename: 'Exam', duedate: 'May 26, 2024', status: 'Submitted'},
    {file: '', requiredFilename: 'Quizzes', duedate: 'May 27, 2024', status: 'Not Yet Submitted'},
    {file: 'Learning Materials', requiredFilename: 'Learning Materials', duedate: 'May 28, 2024', status: 'Submitted'},
    {file: '', requiredFilename: 'Portfolio', duedate: 'May 29, 2024', status: 'Not Yet Submitted'},
  ];

  return (
    <div className='course-list'>
      <div className='course-list-header'>
        <h1>Lander Pelagio</h1>
      </div>
      <div className='course-list-body'>
        <table>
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
                  <span className={document.file ? 'has-attach': 'no-attach'}>
                    {document.file ? <a href='/'>{`${document.file}.pdf`}</a> : <i>No Attach File</i>}
                  </span>
                </td>
                <td>
                  <button className='approve-document' onClick={()=>{
                    let prompMessage = window.confirm("Are you sure you want to Approve the file?");
   
                    if(prompMessage)
                      {
                        alert('Approved successfully!');
                      }
                      else 
                      {
                        return;
                      }    

                  }}>Approve Document</button>
                  <button className='request-resubmission' onClick={handleRequestDocument}>Request Resubmission</button>
                  <button className='reject-document' onClick={handleOpenModal}>Reject Document</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <span className="close" onClick={handleCloseModal}>&times;</span>
            <h2>Reason for Rejection</h2>
            <textarea
              placeholder="Enter your comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <button id="reject-document" onClick={handleSubmitComment}>Reject</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FacultyMemberList;
