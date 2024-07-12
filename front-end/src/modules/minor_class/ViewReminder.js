import React from 'react';
import ViewReminderCSS from '../styles/ViewReminder.module.css';

const ViewReminder = () => {
  const reminders = [
    { filename: 'OBTLP', dueDate: '2024-06-01' },
    { filename: 'Exam', dueDate: '2024-06-02' },
    { filename: 'Quizzes', dueDate: '2024-06-03' },
    { filename: 'Learning Materials', dueDate: '2024-06-04' },
    { filename: 'Portfolio', dueDate: '2024-06-05' }
  ];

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

  return (
    <div className={ViewReminderCSS['reminder-list']}>
      <h2>All Reminders</h2>
      <table id={ViewReminderCSS['ManageReminder-table']}>
        <thead>
          <tr>
            <th>Required Filename</th>
            <th>Due Date</th>
          </tr>
        </thead>
        <tbody>
          {reminders && reminders.map((reminder, index) => (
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
    </div>
  );
};

export default ViewReminder;
