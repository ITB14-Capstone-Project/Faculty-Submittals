import React, { useState } from 'react';
import '../styles/CourseList.css';

const CoursesList = () => {
  const [selectedSemester, setSelectedSemester] = useState('Second Semester A.Y. 2023-2024');

  const documentList = [
    { file: '', requiredFilename: 'OBTLP', duedate: 'May 25, 2024', status: 'Not Yet Submitted' },
    { file: 'Exam', requiredFilename: 'Exam', duedate: 'May 26, 2024', status: 'Submitted' },
    { file: '', requiredFilename: 'Quizzes', duedate: 'May 27, 2024', status: 'Not Yet Submitted' },
    { file: 'Learning Materials', requiredFilename: 'Learning Materials', duedate: 'May 28, 2024', status: 'Submitted' },
    { file: '', requiredFilename: 'Portfolio', duedate: 'May 29, 2024', status: 'Not Yet Submitted' },
  ];

  const semesters = [
    'First Semester A.Y. 2023-2024',
    'Second Semester A.Y. 2023-2024',
    'Summer Term A.Y. 2023-2024',
  ];

  return (
    <div className='course-list'>
      <div className='course-list-header'>
        <h1>CCS112</h1>
        <h3>Applications Development and Emerging Technologies</h3>
      </div>
      <div className='course-list-controls'>
        <div className='semester-select'>
          <label>Select a semester</label>
          <select
            id="semester-select"
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
          >
            {semesters.map((semester, index) => (
              <option key={index} value={semester}>
                {semester}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className='course-list-body'>
        <table>
          <thead>
            <tr>
              <th>Document</th>
              <th>Required Filename</th>
              <th>Due Date</th>
              <th>Status</th>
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
                <td><span>{document.requiredFilename}</span></td>
                <td><span>{document.duedate}</span></td>
                <td><span>{document.status}</span></td>
                <td><input type='file' className='attach-btn' /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CoursesList;
