import React, { useState } from 'react';
import MultiSelect from 'multiselect-react-dropdown';
import '../styles/ManageReminders.css';

const ManageReminders = () => {
  const [isSetCourseModalOpen, setIsSetCourseModalOpen] = useState(false);
  const [isAssignDocumentsModalOpen, setIsAssignDocumentsModalOpen] = useState(false);
  const [newCourse, setNewCourse] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [requiredFilename, setRequiredFilename] = useState('');
  const [requiredExtension, setRequiredExtension] = useState('');
  const [reminders, setReminders] = useState([
    { id: '2001',  filename: 'OBTLP', dueDate: '2024-06-01', extension: 'pdf' },
    { id: '2002',  filename: 'Exam', dueDate: '2024-06-02', extension: 'docx' },
    { id: '2003',  filename: 'Quizzes', dueDate: '2024-06-03', extension: 'pdf' },
  ]);
  
  const [listFacultyMember, setListFacultyMember] = useState([
    { assignedFaculty: ["Alastair Ferrer", "Joe"], course: 'CCS112' },
    { assignedFaculty: ["Kathleen Equial"], course: 'CCS113' },
    { assignedFaculty: ["Lander Pelagio"], course: 'ITEW4' },
  ]);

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
  };

  const handleCourseChange = (event) => {
    setSelectedCourse(event.target.value);
  };

  const handleAddCourse = (event) => {
    event.preventDefault();

    setListFacultyMember([...listFacultyMember, {
      course: newCourse,
      assignedFaculty: selectedFaculty.map(faculty => faculty.assignedFaculty),
    }]);
    setNewCourse('');
    setIsSetCourseModalOpen(false);
  };

  const handleSetDocuments = (event) => {
    event.preventDefault();

    setReminders([...reminders, {
      assignedFaculty: selectedFaculty.map((faculty) => (faculty.assignedFaculty)),
      course: selectedCourse,
      filename: requiredFilename,
      dueDate: dueDate,
      extension: requiredExtension,
    }]);
    setIsAssignDocumentsModalOpen(false);
    setSelectedFaculty([]);
    setSelectedCourse('');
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
            <tr key={index}>
              <td>{listFacultyMember[index % listFacultyMember.length].assignedFaculty.join(", ")}</td>
              <td>{listFacultyMember[index % listFacultyMember.length].course}</td>
              <td>{reminder.filename}</td>
              <td>{formatDate(reminder.dueDate)}</td>
              <td>{reminder.extension}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {isSetCourseModalOpen && (
        <div id='set-course-modal' className='modal'>
          <div id='set-course-modal-content' className='modal-content'>
            <h2>Set Course to Handle</h2>
            <br />
            <form onSubmit={handleAddCourse}>
              <label>Select Faculty Members:</label>
              <MultiSelect
                options={listFacultyMember}
                selectedValues={selectedFaculty}
                onSelect={(selectedList) => setSelectedFaculty(selectedList)}
                onRemove={(selectedList) => setSelectedFaculty(selectedList)}
                displayValue='assignedFaculty'
                placeholder='Select faculty members'
              />
              <br />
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
              <br />

              <div className='button-group'>
                <button type='submit' className='submit-button'>
                  Add Course
                </button>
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
            <br />
            <form onSubmit={handleSetDocuments}>
              <label>Select Faculty Members:</label>
              <MultiSelect
                options={listFacultyMember}
                onSelect={(selectedList) => setSelectedFaculty(selectedList)}
                onRemove={(selectedList) => setSelectedFaculty(selectedList)}
                displayValue='assignedFaculty'
                placeholder='Select faculty members'
              />
              <label>
                Select Course:
                <br />
                <select
                  value={selectedCourse}
                  onChange={handleCourseChange}
                  className='select-course'
                >
                  {listFacultyMember.map((faculty, index) => (
                    <option key={index} value={faculty.course}>
                      {faculty.course}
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
                {selectedCourse && selectedFaculty.length > 0 && (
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
