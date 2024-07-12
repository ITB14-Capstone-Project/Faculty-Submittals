import React, { useState } from 'react';
import MultiSelect from 'multiselect-react-dropdown';
import '../styles/ManageReminders.css';

const ManageReminders = () => {
  const [isSetCourseModalOpen, setIsSetCourseModalOpen] = useState(false);
  const [isAssignDocumentsModalOpen, setIsAssignDocumentsModalOpen] = useState(false);

  const [selectedFaculty, setSelectedFaculty] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState([]);
  const [dueDate, setDueDate] = useState('');
  const [requiredFilename, setRequiredFilename] = useState('');
  const [requiredExtension, setRequiredExtension] = useState('');

  const [reminders, setReminders] = useState([]);
  const [remindedFacultyMembers, setRemindedFacultyMembers] = useState([]);

  const listFacultyMembers = [
    { faculty: 'Alastair Ferrer', existCourse: 'CCS112' },
    { faculty: 'Kathleen Equial', existCourse: 'CCS113' },
    { faculty: 'Lander Pelagio', existCourse: 'ITEW4' },
  ];

  const handleSetCourseModalOpen = () => {
    setIsSetCourseModalOpen(true);
  };

  const handleCloseSetCourseModal = () => {
    setIsSetCourseModalOpen(false);
    setSelectedFaculty([]);
  };

  const handleAssignDocumentsModalOpen = () => {
    setIsAssignDocumentsModalOpen(true);
  };

  const handleCloseAssignDocumentsModal = () => {
    setIsAssignDocumentsModalOpen(false);
    setSelectedFaculty([]);
    setSelectedCourse([]);
    setDueDate('');
    setRequiredFilename('');
    setRequiredExtension('');
  };

  const handleAddCourse = (event) => {
    event.preventDefault();

    if (selectedFaculty.length === 0 || selectedCourse.length === 0) {
      alert("Please select faculty members and course.");
      setIsSetCourseModalOpen(true);
      return;
    }

    setRemindedFacultyMembers([
      ...remindedFacultyMembers,
      {
        assignedFaculty: selectedFaculty.map(faculty => faculty.faculty),
        assignedCourse: selectedCourse.map(course => course.existCourse),
      }
    ]);

    setIsSetCourseModalOpen(false);
  };

  const handleSetDocuments = (event) => {
    event.preventDefault();

    if (selectedFaculty.length === 0 || selectedCourse.length === 0 || !dueDate || !requiredFilename || !requiredExtension) {
      alert("Please fill all required fields.");
      return;
    }

    setReminders([
      ...reminders,
      {
        dueDate: dueDate,
        filename: requiredFilename,  
        extension: requiredExtension,
      }
    ]);

    setIsAssignDocumentsModalOpen(false);
    setSelectedFaculty([]);
    setSelectedCourse([]);
    setDueDate('');
    setRequiredFilename('');
    setRequiredExtension('');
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
    <div className='manage-reminders'>
      <div className='manage-reminders-button-container'>
        <button id='set-course-button' onClick={handleSetCourseModalOpen}>
          Set Course
        </button>
        <button id='set-documents-button' onClick={handleAssignDocumentsModalOpen}>
          Set Documents
        </button>
      </div>

      <div className='tabular-container'>
        <h1 className='reminder-table-header-documents'>Set Requirements to Faculty Member</h1>
        <table id='ManageReminder-table'>
          <thead>
            <tr>
              <th>Name of Faculty Member</th>
              <th>Assigned Course</th>
              <th>Required Filename</th>
              <th>Due Date</th>
              <th>Required Extension</th>
            </tr>
          </thead>
          <tbody>
            {reminders.map((reminder, index) => (
              <tr>
                <td>
                  {remindedFacultyMembers[index].assignedFaculty.map((faculty) => (
                    <div>{faculty}</div>
                  ))}
                </td>
                <td>
                  {remindedFacultyMembers[index].assignedCourse.map((course) => (
                    <div>{course}</div>
                  ))}
                </td>
                <td>{reminder.filename}</td>
                <td>{formatDate(reminder.dueDate)}</td>
                <td>{reminder.extension}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {isSetCourseModalOpen && (
        <div id='set-course-modal' className='modal'>
          <div id='set-course-modal-content' className='modal-content'>
            <h2>Set Course to Handle</h2>
            <br />
            <form onSubmit={handleAddCourse}>
              <label>Select Faculty Members:</label>
              <MultiSelect
                options={listFacultyMembers}
                onSelect={(selectedList) => setSelectedFaculty(selectedList)}
                onRemove={(selectedList) => setSelectedFaculty(selectedList)}
                displayValue='faculty'
                placeholder='Select faculty members'
              />
              <br />
              <label>Select Course:</label>
              <MultiSelect
                options={listFacultyMembers}
                onSelect={(selectedList) => setSelectedCourse(selectedList)}
                onRemove={(selectedList) => setSelectedCourse(selectedList)}
                displayValue='existCourse'
                placeholder='Select course'
              />
              <br />
              <div className='button-group'>
        
                   <button type='submit' className='submit-button'>
                      Add Course
                    </button>
        
                <button onClick={handleCloseSetCourseModal} className='cancel-button'>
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
            <br />
            <form onSubmit={handleSetDocuments}>
              <label>Select Faculty Members:</label>
              <MultiSelect
                options={remindedFacultyMembers}
                onSelect={(selectedList) => setSelectedFaculty(selectedList)}
                onRemove={(selectedList) => setSelectedFaculty(selectedList)}
                displayValue='assignedFaculty'
                placeholder='Select faculty members'
              />
              <br />
              {selectedFaculty.length > 0 && (
                <>
                  <label>
                    Due Date:
                    <br />
                    <input
                      type='date'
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
                {dueDate && requiredExtension && (
                  <button type='submit' className='submit-button'>
                    Set Documents
                  </button>
                )}
                <button type='button' onClick={handleCloseAssignDocumentsModal} className='cancel-button'>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageReminders;
