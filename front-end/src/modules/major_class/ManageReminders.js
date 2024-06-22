  import React, { useState } from 'react';
  import '../styles/ManageReminders.css';

  const ManageReminders = () => {
    const [courses, setCourses] = useState([
      { id: 1, course: 'CCS112' },
      { id: 2, course: 'CCS113' },
      { id: 3, course: 'ITEW4' },
    ]);

    const [newCourse, setNewCourse] = useState('');
    const [isSetCourseModalOpen, setIsSetCourseModalOpen] = useState(false);
    const [isAssignDocumentsModalOpen, setIsAssignDocumentsModalOpen] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState('');
    const [selectedFaculty, setSelectedFaculty] = useState([]);

    const [dueDate, setDueDate] = useState('');
    const [requiredFilename, setRequiredFilename] = useState('');
    const [requiredExtension, setRequiredExtension] = useState('');
    const [maximumFileSize, setMaximumFileSize] = useState('');

    const reminders = [
      { id: 1, filename: 'OBTLP', dueDate: '2024-06-01', extension: 'pdf', maxSize: '10 MB' },
      { id: 2, filename: 'Exam', dueDate: '2024-06-02', extension: 'docx', maxSize: '5 MB' },
      { id: 3, filename: 'Quizzes', dueDate: '2024-06-03', extension: 'pdf', maxSize: '8 MB' },
      { id: 4, filename: 'Learning Materials', dueDate: '2024-06-04', extension: 'txt', maxSize: '2 MB' },
      { id: 5, filename: 'Portfolio', dueDate: '2024-06-05', extension: 'zip', maxSize: '20 MB' },
    ];

    const listMembers = [
      { id: '2001', path: 'admin/faculty-member/2001', title: 'Kathleen Equial' },
      { id: '2002', path: 'admin/faculty-member/2002', title: 'Alastair Ferrer' },
      { id: '2003', path: 'admin/faculty-member/2003', title: 'Lander Pelagio' },
      { id: '2004', path: 'admin/faculty-member/2004', title: 'John Doe' },
      { id: '2005', path: 'admin/faculty-member/2005', title: 'Jane Smith' },
      { id: '2006', path: 'admin/faculty-member/2006', title: 'Michael Johnson' },
    ];

    const handleSetCourseModalOpen = () => {
      setIsSetCourseModalOpen(true);
    };

    const handleCloseSetCourseModal = () => {
      setIsSetCourseModalOpen(false);
      setSelectedFaculty([]);
      setNewCourse('');
    };

    const handleAssignDocumentsModalOpen = () => {
      setIsAssignDocumentsModalOpen(true);
    };

    const handleCloseAssignDocumentsModal = () => {
      setIsAssignDocumentsModalOpen(false);
      setSelectedCourse('');
      setSelectedFaculty([]);
      setDueDate('');
      setRequiredFilename('');
      setRequiredExtension('');
      setMaximumFileSize('');
    };

    const handleCourseChange = (event) => {
      setSelectedCourse(event.target.value);
    };

    const handleCheckboxChange = (event) => {
      const { value, checked } = event.target;
      if (checked) {
        setSelectedFaculty([...selectedFaculty, value]);
      } else {
        setSelectedFaculty(selectedFaculty.filter((faculty) => faculty !== value));
      }
    };

    const handleAddCourse = (event) => {
      event.preventDefault(); // Prevent form submission

      if (newCourse.trim() !== '') {
        const courseExists = courses.some((course) => course.course === newCourse);
        if (!courseExists) {
          setCourses([...courses, { id: courses.length + 1, course: newCourse }]);
          setNewCourse('');
          setIsSetCourseModalOpen(false);
        } else {
          alert('Course already exists.');
        }
      } else {
        alert('Please enter a course name.');
      }
    };

    const formatDate = (dateString) => {
      const date = new Date(dateString);
      const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December',
      ];

      const month = months[date.getMonth()];
      const day = date.getDate();
      const year = date.getFullYear();

      return `${month} ${day}, ${year}`;
    };

    return (
      <div className='manage-submittals'>
        <div className='manage-submittals-button-container'>
          <button id='set-course-button' onClick={handleSetCourseModalOpen}>
            Set Course
          </button>
          <button id='set-documents-button' onClick={handleAssignDocumentsModalOpen}>
            Set Documents
          </button>
        </div>
        <table id='ManageReminder-table'>
          <thead>
            <tr>
              <th>Required Filename</th>
              <th>Due Date</th>
              <th>Required Extension</th>
            </tr>
          </thead>
          <tbody>
            {reminders.map((reminder) => (
              <tr key={reminder.id}>
                <td>{reminder.filename}</td>
                <td>{formatDate(reminder.dueDate)}</td>
                <td>{reminder.extension}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <table id='ManageReminder-table' style={{ width: '36.5%' }}>
          <thead>
            <tr>
              <th>Course</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id}>
                <td>{course.course}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {isSetCourseModalOpen && (
          <div id='set-course-modal' className='modal'>
            <div id='set-course-modal-content' className='modal-content'>
              <h2>Set Course to Handle</h2>
              <form onSubmit={handleAddCourse}>
                <label>
                Select Faculty Members:
                  <div  style={{'box-shadow': '0px 3px 10px rgba(108, 117, 125, 0.2)',
                                'padding': '1rem 1rem', 'border-radius': '1rem'
                              }}>     
                  {listMembers.map((member) => (
                    <div key={member.id}>
                      <input                    
                        type='checkbox'
                        id={member.id}
                        value={member.title}
                        onChange={handleCheckboxChange}
                        checked={selectedFaculty.includes(member.title)}
                      />
                      <label htmlFor={member.id}>{member.title}</label>
                    </div>
                  ))}
                    </div>
                </label>
              
                {selectedFaculty.length > 0 && (
                  <div>
                    <label>
                      New Course:
                      <input
                        className='input-new-course'
                        type='text'
                        value={newCourse}
                        onChange={(e) => setNewCourse(e.target.value)}
                        placeholder='Enter new course name'
                        required
                      />
                    </label>
                  </div>
                )}
                <div className='button-group'>
                  {selectedFaculty.length > 0 && (
                    <button type='submit' className='submit-button'>
                      Add Course
                    </button>
                  )}
                  <button type='button' onClick={handleCloseSetCourseModal} className='cancel-button'>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {isAssignDocumentsModalOpen && (
          <div id='set-documents-modal' className='modal'>
            <div id='set-documents-modal-content' className='modal-content'>
              <h2>Set Documents to Handle</h2>
              <form>
                <label>
                  Select Faculty Members:
                  <div style={{'box-shadow': '0px 3px 10px rgba(108, 117, 125, 0.2)',
                                'padding': '1rem 1rem', 'border-radius': '1rem'
                              }}>    
                  {listMembers.map((member) => (
                    <div key={member.id}>
                      <input
                        type='checkbox'
                        id={member.id}
                        value={member.title}
                        onChange={handleCheckboxChange}
                        checked={selectedFaculty.includes(member.title)}
                      />
                      <label htmlFor={member.id}>{member.title}</label>
                    </div>
                  ))}
                     </div>
                </label>
             

                {selectedFaculty.length > 0 ? (
                  <>
                    <label>
                      Select Course:
                      <br />
                      <select
                        value={selectedCourse}
                        onChange={handleCourseChange}
                        className='select-course'
                      >
                        {courses.map((course) => (
                          <option key={course.id} value={course.course}>
                            {course.course}
                          </option>
                        ))}
                      </select>
                    </label>

                    {selectedCourse && (
                      <>
                        <label>
                          Due Date:
                          <br />
                          <input
                            type='text'
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            placeholder='Enter due date (e.g., January 1, 2024)'
                            required
                            className='input-dueDate'
                          />
                        </label>

                        <label>
                          Document Name:
                          <br />
                          <input
                            type='text'
                            value={requiredFilename}
                            onChange={(e) => setRequiredFilename(e.target.value)}
                            placeholder='Enter document name'
                            required
                            className='input-document-name'
                          />
                        </label>
                        <label>
                          Required Extension:
                          <br />
                          <input
                            type='text'
                            value={requiredExtension}
                            onChange={(e) => setRequiredExtension(e.target.value)}
                            placeholder='Enter required extension'
                            required
                            className='input-extension'
                          />
                        </label>                 
                      </>
                    )}
                    <div className='button-group'>
                      {selectedCourse && selectedFaculty.length > 0 && (
                        <button type='submit' className='submit-button'>
                          Set Documents
                        </button>
                      )}
                      <button type='button' onClick={handleCloseAssignDocumentsModal} className='cancel-button'>
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <div className='button-group'>
                    <button type='button' onClick={handleCloseAssignDocumentsModal} className='cancel-button'>
                      Cancel
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        )}
      </div>
    );
  };

  export default ManageReminders;
