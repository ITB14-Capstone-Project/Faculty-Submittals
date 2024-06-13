import React, { useState } from 'react';
import '../styles/ManageSubmittals.css';

const ManageSubmittals = () => {
  const [reminders, setReminders] = useState([
    { filename: 'OBTLP', dueDate: '2024-06-01' },
    { filename: 'Exam', dueDate: '2024-06-02' },
    { filename: 'Quizzes', dueDate: '2024-06-03' },
    { filename: 'Learning Materials', dueDate: '2024-06-04' },
    { filename: 'Portfolio', dueDate: '2024-06-05' }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newReminder, setNewReminder] = useState({ filename: '', dueDate: '' });

  const addReminder = (newReminder) => {
    setReminders([...reminders, newReminder]);
    setIsModalOpen(false);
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
    // Here you could potentially perform actions related to sending reminders to faculty
    // For now, let's just log it to show that reminders would be sent
    console.log('Sending reminders to faculty:', reminders);
  };

  return (
    <div className='manage-submittals'>
      <div className='manage-submittals-button-container'>
        <button className='add-new-reminder-button' onClick={() => setIsModalOpen(true)}>
          Add New Submittals Reminder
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
            <span id="reminder-close" onClick={() => setIsModalOpen(false)}>&times;</span>
            <h2>Add New Reminder</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              addReminder(newReminder);
            }}>
              <label>
                Filename:
                <input
                  type="text"
                  name="filename"
                  value={newReminder.filename}
                  onChange={handleInputChange}
                  required
                />
              </label>
              <label>
                Due Date:
                <input
                  type="date"
                  name="dueDate"
                  value={newReminder.dueDate}
                  onChange={handleInputChange}
                  required
                />
              </label>
              <button type="submit" id="add-reminder-modal">Add</button>
              <button type="button" id="cancel-reminder-modal" onClick={() => setIsModalOpen(false)}>Cancel</button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default ManageSubmittals;
