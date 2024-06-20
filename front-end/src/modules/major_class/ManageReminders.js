import React, { useState } from 'react';
import '../styles/ManageReminders.css';

const ManageReminders = () => {
  const [reminders, setReminders] = useState([
    { filename: 'OBTLP', dueDate: '2024-06-01' },
    { filename: 'Exam', dueDate: '2024-06-02' },
    { filename: 'Quizzes', dueDate: '2024-06-03' },
    { filename: 'Learning Materials', dueDate: '2024-06-04' },
    { filename: 'Portfolio', dueDate: '2024-06-05' }
  ]);

  const listMember = [
    { id: '2001', path: 'admin/faculty-member/2001', title: 'Kathleen Equial' },
    { id: '2002', path: 'admin/faculty-member/2002', title: 'Alastair Ferrer' },
    { id: '2003', path: 'admin/faculty-member/2003', title: 'Lander Pelagio' },
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newReminder, setNewReminder] = useState(reminders);

  const addReminder = (reminder) => {
    setReminders([...reminders, reminder]);
    setIsModalOpen(false);
    setNewReminder({ filename: '', dueDate: '' });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewReminder({ ...newReminder, [name]: value });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    
    const month = months[date.getMonth()];
    const day = date.getDate();
    const year = date.getFullYear();
    
    return `${month} ${day}, ${year}`;
  };

  const handleSendToFaculty = () => {
    console.log('Sending reminders to faculty:', reminders);
  };

  return (
    <div className='manage-submittals'>
      <div className='manage-submittals-button-container'>
        <button id='add-new-reminder-button' onClick={() => setIsModalOpen(true)}>
       set course to be handle.
        </button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Required Filename</th>
            <th>Due Date</th>
          </tr>
        </thead>
        <tbody>
          {reminders.map((reminder, index) => (
            <tr key={index}>
              <td>
                <span>{reminder.filename}</span>
              </td>
              <td>
                <span>{formatDate(reminder.dueDate)}</span>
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
        <div id="reminder-modal" className="show">
          <div id="reminder-modal-content">
            <span id="reminder-close" onClick={() => setIsModalOpen(false)}></span>
            <h2>Add New Reminder</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              addReminder(newReminder);
            }}>
              <label>
                Faculty Member:
                <br/>
                <select
                  name="filename"
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Faculty Member</option>
                  {listMember.map(member => (
                    <option>{member.title}</option>
                  ))}
                </select>
              </label>
            
              <input type="submit" id="add-reminder-modal" value="Add"/>
              <input type="button" id="cancel-reminder-modal" onClick={() => setIsModalOpen(false)}value="Cancel"/>
            </form> 
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageReminders;
