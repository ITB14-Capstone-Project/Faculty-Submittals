import React, { useState } from 'react';
import '../styles/ManageReminders.css'; // Ensure this imports your CSS file

const ManageReminders = () => {
  const [courses, setCourses] = useState([
    { course: 'CCS112' },
    { course: 'CCS113' },
    { course: 'ITEW4' },
  ]);

  const [newCourse, setNewCourse] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');

  const reminders = [
    { filename: 'OBTLP', dueDate: '2024-06-01' },
    { filename: 'Exam', dueDate: '2024-06-02' },
    { filename: 'Quizzes', dueDate: '2024-06-03' },
    { filename: 'Learning Materials', dueDate: '2024-06-04' },
    { filename: 'Portfolio', dueDate: '2024-06-05' },
  ];

  const listMember = [
    { id: '2001', path: 'admin/faculty-member/2001', title: 'Kathleen Equial' },
    { id: '2002', path: 'admin/faculty-member/2002', title: 'Alastair Ferrer' },
    { id: '2003', path: 'admin/faculty-member/2003', title: 'Lander Pelagio' },
  ];

  const handleCourseChange = (event) => {
    setSelectedCourse(event.target.value);
  };

  const handleAddCourse = () => {
    if (newCourse.trim() !== '') {
      setCourses([...courses, { course: newCourse }]);
      setNewCourse('');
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

  const handleSendToFaculty = () => {
    alert(`Sending reminders to faculty: ${reminders.map((r) => r.filename).join(', ')}`);
  };

  return (
    <div className='manage-submittals'>
      <div className='manage-submittals-button-container'>
        <button id='add-new-reminder-button' onClick={() => setIsModalOpen(true)}>
          Add New Reminder
        </button>
      </div>
      <table className='manage-submittals-table'>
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
              <td>
                <span>{reminders[index].filename}</span>
              </td>
              <td>
                <span>{formatDate(reminders[index].dueDate)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className='send-container'>
        <button className='send' onClick={handleSendToFaculty}>
          Send to Faculty Member
        </button>
      </div>
      {isModalOpen && (
  <div id='reminder-modal' className='show'>
    <div id='reminder-modal-content'>
      <span id='reminder-close' onClick={() => setIsModalOpen(false)}>
        &times;
      </span>
      <h2>Set Course to Handle</h2>
      <form onSubmit={handleAddCourse}>
        <label htmlFor='faculty-select'>
          Faculty Member:
          <br />
          <select
            id='faculty-select'
            name='filename'
            value={selectedCourse}
            onChange={handleCourseChange}
            required
          >
            <option value=''>Select Faculty Member</option>
            {listMember.map((member) => (
              <option key={member.id} value={member.title}>
                {member.title}
              </option>
            ))}
          </select>
        </label>
        <label htmlFor='add-course-input'>
          Add Course:
          <br />
          <input
            id='add-course-input'
            type='text'
            value={newCourse}
            onChange={(e) => setNewCourse(e.target.value)}
          />
        </label>
        <div className='button-group'>
          <button type='submit' id='add-reminder-modal'>
            Add Course
          </button>
          <button type='button' id='cancel-reminder-modal' onClick={() => setIsModalOpen(false)}>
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