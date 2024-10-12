import React from 'react' // -- DO NOT REMOVE --
import ViewReminderCSS from "../styles/ViewReminder.module.css";

const ViewReminder = () => {
  return (
    <div className={ViewReminderCSS["reminder-list"]}>
      <h2>All Reminders</h2>
      <table id={ViewReminderCSS["ManageReminder-table"]}>
        <thead>
          <tr>
            <th>Required Filename</th>
            <th>Description</th>
            <th>Due Date</th>
          </tr>
        </thead>
        <tbody>
          {localStorage.getItem("Role") === "faculty member" ? (
            <>
              {[].map(
                (reminder, index) =>
                  0 === reminder.facultyId && (
                    <tr key={index}>
                      <td>
                        <span>{reminder.courseCode}</span>
                      </td>
                      <td>
                        <span>{reminder.courseDescription}</span>
                      </td>
                      <td>
                        <span>{'update mo to'}</span>
                      </td>
                    </tr>
                  )
              )}
            </>
          ) : (
            <>
              {[].map((reminder, index) => (
                <tr key={index}>
                  <td>
                    <span>{reminder.courseCode}</span>
                  </td>
                  <td>
                    <span>{reminder.courseDescription}</span>
                  </td>
                  <td>
                    <span>{'update mo to'}</span>
                  </td>
                </tr>
              ))}
            </>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ViewReminder;
