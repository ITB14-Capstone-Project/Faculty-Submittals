import React, { useState } from 'react';
import '../styles/ManageReminders.css'; // Import your CSS file

const ManageReminders = () => {
  const [courses, setCourses] = useState([
    { course: 'CCS112' },
    { course: 'CCS113' },
    { course: 'ITEW4' },
  ]);

  const [newCourse, setNewCourse] = useState('');
  const [isSetCourseModalOpen, setIsSetCourseModalOpen] = useState(false);
  const [isAssignCourseModalOpen, setIsAssignCourseModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState('');

  const reminders = [
    { filename: 'OBTLP', dueDate: '2024-06-01' },
    { filename: 'Exam', dueDate: '2024-06-02' },
    { filename: 'Quizzes', dueDate: '2024-06-03' },
    { filename: 'Learning Materials', dueDate: '2024-06-04' },
    { filename: 'Portfolio', dueDate: '2024-06-05' },
  ];

  const listMembers = [
    { id: '2001', path: 'admin/faculty-member/2001', title: 'Kathleen Equial' },
    { id: '2002', path: 'admin/faculty-member/2002', title: 'Alastair Ferrer' },
    { id: '2003', path: 'admin/faculty-member/2003', title: 'Lander Pelagio' },
  ];

  const handleSetCourseModalOpen = () => {
    setIsSetCourseModalOpen(true);
  };

  const handleAssignCourseModalOpen = () => {
    setIsAssignCourseModalOpen(true);
  };

  const handleCourseChange = (event) => {
    setSelectedCourse(event.target.value);
  };

  const handleFacultyChange = (event) => {
    setSelectedFaculty(event.target.value);
  };

  const handleAddCourse = () => {
    if (newCourse.trim() !== '') {
      setCourses([...courses, { course: newCourse }]);
      setNewCourse('');
      setIsSetCourseModalOpen(false); // Close modal after adding course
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
        <button id='add-new-reminder-button' onClick={handleSetCourseModalOpen}>
          Set Course
        </button>
        <button id='assign-course-button' onClick={handleAssignCourseModalOpen}>
          Assign Course
        </button>
      </div>
      <table id='ManageReminder-table'>
        <thead>
          <tr>
            <th>Course</th>
            <th>Required Filename</th>
            <th>Due Date</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course, index) => (
            <tr key={index}>
              <td>{course.course}</td>
              <td>{reminders[index].filename}</td>
              <td>{formatDate(reminders[index].dueDate)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {/* Set Course Modal */}
      {isSetCourseModalOpen && (
        <div id='set-course-modal' className='modal'>
          <div id='set-course-modal-content' className='modal-content'>
            <span id='reminder-close' onClick={() => setIsSetCourseModalOpen(false)}>
              &times;
            </span>
            <h2>Set Course to Handle</h2>
            <form onSubmit={handleAddCourse}>
              <label>
                Add Course:
                <br />
                <input
                  type='text'
                  value={newCourse}
                  onChange={(e) => setNewCourse(e.target.value)}
                  required
                />
              </label>
              <div className='button-group'>
                <button type='submit'>
                  Add Course
                </button>
                <button type='button' onClick={() => setIsSetCourseModalOpen(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Assign Course Modal */}
      {isAssignCourseModalOpen && (
        <div id='assign-course-modal' className='modal'>
          <div id='assign-course-modal-content' className='modal-content'>
            <span id='reminder-close' onClick={() => setIsAssignCourseModalOpen(false)}>
              &times;
            </span>
            <h2>Assign Course to Faculty</h2>
            <form>
              <label>
                Select Faculty Member:
                <br />
                <select value={selectedFaculty} onChange={handleFacultyChange} required>
                  <option value=''>Select Faculty Member</option>
                  {listMembers.map((member) => (
                    <option key={member.id} value={member.title}>
                      {member.title}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Select Course:
                <br />
                <select value={selectedCourse} onChange={handleCourseChange} required>
                  <option value=''>Select Course</option>
                  {courses.map((course, index) => (
                    <option key={index} value={course.course}>
                      {course.course}
                    </option>
                  ))}
                </select>
              </label>
              <div className='button-group'>
                <button type='submit'>
                  Assign Course
                </button>
                <button type='button' onClick={() => setIsAssignCourseModalOpen(false)}>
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
