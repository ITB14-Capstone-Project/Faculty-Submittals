import React from 'react';
import ViewReminderCSS from '../styles/ViewReminder.module.css';
import { useMyCourses } from '../hooks/useMyCourses'
import { useManageTeacherLoad } from '../hooks/useManageTeacherLoad';
import { useCurrentLoggedIn } from '../hooks/useCurrentLoggedIn';

const ViewReminder = () => {  
  const { userProfile } = useCurrentLoggedIn();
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

      {localStorage.getItem('Role') === 'faculty member' ?
          <>
          {documentList.map((reminder, index) => 
              userProfile.number === reminder.facultyId &&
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
            )}
          </>
          :
          <>
           {documentList.map((reminder, index) => 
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
            )}
          </>
         
      }
        
        </tbody>
      </table>
    </div>
  );
};

export default ViewReminder;
