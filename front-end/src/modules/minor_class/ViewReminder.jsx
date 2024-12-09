import React, { useContext, useEffect, useState } from 'react'; // -- DO NOT REMOVE --
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import ViewReminderCSS from "../styles/ViewReminder.module.css";
import DashboardCSS from "../styles/Dashboard.module.css";
import { AuthContext as AdminContext } from '../major_class/Admin_UI';
import { AuthContext as FacultyContext } from '../minor_class/Faculty_UI';
import { useFetchReminders } from '../hooks/reminders/useFetchReminders';
import { useFormatDate } from '../hooks/useFormatDate';
import UseLoading from '../hooks/useLoading';

const ViewReminder = () => {
  
  const { formatDate } = useFormatDate();
  const { id, role } = useContext(AdminContext) || useContext(FacultyContext) || {};
  const { reminder, loading } = useFetchReminders(role, id);
  const navigate = useNavigate();

  const [adminReminders, setAdminReminders] = useState([]);
  const [userReminders, setUserReminders] = useState([]);


  const handleBackClick = () => {
    navigate(-1); 
  };

  useEffect(() => {
    const allReminders = [];
    const currentId = id;


    if (role === 'faculty_member') {
      if (reminder?.teaching_load) {
        const facultyNotifications = reminder.teaching_load
          .filter(val => val.user_id === currentId) 
          .map((remind) => ({
            type: 'teaching_load',
            assigned_by: remind.assigned_by,
            course_description: remind.course_description,
            assigned_date: remind.assigned_date,
            link: '/faculty/courses',
          }));
        allReminders.push(...facultyNotifications);
      }

      if (reminder?.set_documents) {
        const documentReminder = reminder.set_documents
          .filter(remind => remind.teaching_load?.user_id === currentId)
          .map((remind) => ({
            type: 'set_documents',
            assigned_by: remind.assigned_by,
            document_description: remind.document_description,
            assigned_date: remind.assigned_date,
            course_code: remind.teaching_load?.course || '--',
            link: '/faculty/courses',
          }));
        allReminders.push(...documentReminder);
      }

      setUserReminders(allReminders);
    }

    if (role === 'admin_dean' || role === 'admin_department_chair' || role === 'admin_secretary') { 
      if (reminder?.submitted) {
        const adminReminders = reminder.submitted.map((remind) => ({
          type: 'submitted',
          username: `${remind.user.lastname}, ${remind.user.firstname}`,
          document_name: remind.document_name,
          document_path: remind.document_path,
          status: remind.status,
          submitted_date: remind.submitted_date,
          link: `/admin/view-reminder`,
        }));
        allReminders.push(...adminReminders);
      }
      setAdminReminders(allReminders); 
    }

  }, [reminder, id, role]); 

  if(loading) return <UseLoading/>

  return (
    <div className={ViewReminderCSS["reminder-list"]}>
      <h2>All Reminders</h2>

      <button onClick={handleBackClick} style={{ marginBottom: '10px' }} className={`${DashboardCSS.button} ${DashboardCSS.back}`}>
        Back
      </button>

      {role === 'admin_dean' || role === 'admin_department_chair' || role === 'admin_secretary' ? (
        <>
          <table id={ViewReminderCSS["ManageReminder-table"]}>
            <tbody>
              {adminReminders.length > 0 ? (
                adminReminders.map((remind, index) => (
                  <tr key={index}>
                    <td>
                      <span>
                        {remind.type === 'submitted' ? (
                          <>
                            <b>{remind.username}</b> submitted <b>{remind.document_name}</b>
                            {remind.submitted_date && (
                              <span> at {formatDate(remind.submitted_date)}</span>
                            )}
                            <span>.</span>
                          </>
                        ) : null}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                    <td colSpan="1">No reminders available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </>
      ) : null}

      {(role === 'faculty_member') ? (
        <>
          <table id={ViewReminderCSS["ManageReminder-table"]}>
            <tbody>
              {userReminders.length > 0 ? (
                userReminders.map((remind, index) => (
                  <tr key={index}>
                    <td>
                      <span>
                        {remind.type === 'teaching_load' ? (
                          <>
                            <b>{remind.assigned_by}</b> created <b>{remind.course_description}</b>
                            {remind.assigned_date && (
                              <span> at {formatDate(remind.assigned_date)}</span>
                            )}
                            <span>.</span>
                          </>
                        ) : remind.type === 'set_documents' ? (
                          <>
                            <b>{remind.assigned_by}</b> created <b>{remind.document_description}</b>
                            {remind.assigned_date && (
                              <span> at {formatDate(remind.assigned_date)}</span>
                            )}
                            <span>.</span>
                          </>
                        ) : null}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="1">No reminders available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </>
      ) : null}
    </div>
  );
};

export default ViewReminder;
