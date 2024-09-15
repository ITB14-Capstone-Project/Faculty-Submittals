import React from 'react';
import ViewReminderCSS from '../styles/ViewReminder.module.css';
import { useMyCourses } from '../hooks/useMyCourses'
import { useManageTeacherLoad } from '../hooks/useManageTeacherLoad';

const ViewReminder = () => {

  const { documentList } = useMyCourses();

  const { FormatDate } = useManageTeacherLoad();

  return (
    <div className={ViewReminderCSS['reminder-list']}>
      <h2>All Reminders</h2>
      <table id={ViewReminderCSS['ManageReminder-table']}>
        <thead>
          <tr>
            <th>Required Filename</th>
            <th>Description</th>
            <th>Due Date</th>
          </tr>
        </thead>
        <tbody>
          {documentList && documentList.map((reminder, index) => (
            <tr key={index}>
              <td>
                <span>{reminder.courseCode}</span>
              </td>
              <td>
                <span>{reminder.courseDescription}</span>
              </td>
              <td>
                <span>{FormatDate(reminder.dueDate)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewReminder;
