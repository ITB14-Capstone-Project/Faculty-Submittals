import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import MyFacultyMemberListCSS from '../styles/MyFacultyMemberList.module.css';

const MyFacultyMemberList = () => {
  const [documentList, setDocumentList] = useState([
    { file: '', requiredFilename: 'OBTLP', duedate: 'May 25, 2024', status: 'Not Yet Submitted', remarks: 'Not Yet Approved' },
    { file: 'Exam', requiredFilename: 'Exam', duedate: 'May 26, 2024', status: 'Submitted', remarks: 'Approved' },
    { file: '', requiredFilename: 'Quizzes', duedate: 'May 27, 2024', status: 'Not Yet Submitted' , remarks: 'Not Yet Approved' },
    { file: 'Learning Materials', requiredFilename: 'Learning Materials', duedate: 'May 28, 2024', status: 'Not Yet Submitted' , remarks: 'Not Yet Approved'  },
    { file: '', requiredFilename: 'Portfolio', duedate: 'May 29, 2024', status: 'Not Yet Submitted', remarks: 'Resubmitted'  },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [comment, setComment] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleOpenModal = (index) => {
    setSelectedIndex(index);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleApproved = (index) => {
    setDocumentList(
      documentList.map((docu, i) => 
        i === index ? { ...docu, remarks: 'Approved' } : docu
      )
    );
  };

  const handleSubmitComment = () => {
    if (!comment) {
      alert('Please input a comment first!');
      return;
    }

    const confirmMessage = window.confirm("Are you sure you want to request a resubmission?");
    if (confirmMessage) {
      alert('Resubmission requested successfully!');
      setComment('');
      handleCloseModal();

      setDocumentList(
        documentList.map((docu, i) =>
          i === selectedIndex ? { ...docu, remarks: 'Resubmitted' } : docu
        )
      );
    }
  };

  return (
    <div className={MyFacultyMemberListCSS["faculty-member-list"]}>
        <div className={MyFacultyMemberListCSS['faculty-member-list-header']}>
            <h1>Lander Pelagio</h1>
          </div>
        <div id={MyFacultyMemberListCSS['MyFacultyMemberlist-table-container']}>
          <div>
            <table id={MyFacultyMemberListCSS['MyFacultyMemberlist-table']}>
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Remarks</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {documentList.map((document, index) =>

                    document.remarks !== 'Approved' &&  document.remarks !== 'Resubmitted'   ?           
                    <tr key={index}>
                      <td>
                        <span className={document.file ? MyFacultyMemberListCSS['has-attach'] : MyFacultyMemberListCSS['no-attach']}>
                          {document.file ? <a href={`/${document.file}.pdf`}>{document.file}</a> : <i>No Attach File</i>}
                        </span>
                      </td>
                      <td> <i>{document.remarks}</i> </td>
                      <td>
                        <button
                          className={MyFacultyMemberListCSS['approve-document']}
                          onClick={() => {
                            const confirmMessage = window.confirm("Are you sure you want to approve the file?");
                            if (confirmMessage) {
                              alert('Approved successfully!');
                              handleApproved(index);
                            }
                          }}
                        >
                          Approve Document
                        </button>
                        <button
                          className={MyFacultyMemberListCSS['request-resubmission']}
                          onClick={() => handleOpenModal(index)}
                        >
                          Request Resubmission
                        </button>
                      </td>
                    </tr>
                      : ''
                )}
              </tbody>
            </table>
          </div>

          {showModal && (
            <div className={MyFacultyMemberListCSS["faculty-member-list-modal"]}>
              <div className={MyFacultyMemberListCSS["faculty-member-list-modal-content"]}>
                <span className={MyFacultyMemberListCSS["faculty-member-list-close"]} onClick={handleCloseModal}>&times;</span>
                <h2>Reason for Resubmission</h2>
                <textarea
                  className={MyFacultyMemberListCSS['faculty-member-list-modal-text-area']}
                  placeholder="Add your reason here..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
                <button className={MyFacultyMemberListCSS["faculty-member-list-reject-document-modal"]} onClick={handleSubmitComment}>Resubmit</button>
              </div>
            </div>
          )}

          <Link to='/admin/my-faculty-members'>
            <button id={MyFacultyMemberListCSS['MyFacultyMemberList-back-button']}>
              <FaArrowLeft /> Back
            </button>
          </Link>
        </div>
      </div>
  );
};

export default MyFacultyMemberList;
