import React from 'react'; // -- DO NOT REMOVE --
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import ViewReminderCSS from "../styles/ViewReminder.module.css";
import DashboardCSS from "../styles/Dashboard.module.css";

const ViewReminder = () => {
  const navigate = useNavigate(); 

  const handleBackClick = () => {
    navigate(-1); 
  };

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
              {/* Replace empty array with actual reminders */}
              {[].map((reminder, index) =>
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

      <button onClick={handleBackClick} style={{marginTop: '10px'}} className={`${DashboardCSS.button} ${DashboardCSS.back}`}>
          Back
      </button>

    </div>
  );
};

export default ViewReminder;
