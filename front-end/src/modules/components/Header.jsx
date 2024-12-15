import React, { useState, useEffect, useContext } from 'react';
import { FaRegBell, FaBell, FaCalendarAlt, FaCalendarPlus} from 'react-icons/fa';
import { BsFilePerson } from 'react-icons/bs';
import { FiUser, FiUnlock } from 'react-icons/fi';
import { MdLogout } from 'react-icons/md';
import HeaderCSS from '../styles/Header.module.css';
import { Link } from 'react-router-dom';
import { useFormatDate } from '../hooks/useFormatDate';
import { useFetchNotifications } from '../hooks/notifications/useFetchNotifications';
import { AuthContext as FacultyContext } from '../minor_class/Faculty_UI';
import { AuthContext as AdminContext } from '../major_class/Admin_UI';
import { useSubmittalsNotified } from '../hooks/notifications/useSubmittalsNotified';
import { useTeachingLoadsNotified } from '../hooks/notifications/useTeachingLoadsNotified';
import { useSetDocumentsNotified } from '../hooks/notifications/useSetDocumentsNotified';
import { useResubmitCommentsNotified } from '../hooks/notifications/useResubmitCommentsNotified';

const AddAcademicYearModal = React.lazy(()=> import("../major_class/AddAcademicYearModal")) 
const ChangeAcademicYearModal = React.lazy(()=> import("../major_class/ChangeAcademicYearModal"))

const Header = (props) => {
  const { formatDate } = useFormatDate();

  const { notifications , refetchNotifications } = useFetchNotifications(props.type, props.userId);
  const { submittalsNotified } = useSubmittalsNotified()
  const { resubmitCommentsNotified } = useResubmitCommentsNotified()
  const { teachingLoadsNotified } = useTeachingLoadsNotified()
  const { setDocumentsNotified } = useSetDocumentsNotified()


  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isAddAcademicYear, setisAddAcademicYear] = useState(false)
  const [isChangeAcademicYear, setisChangeAcademicYear] = useState(false)

  const [formattedNotifications, setFormattedNotifications] = useState([]);
  const facultyContext = useContext(FacultyContext);
  const adminContext = useContext(AdminContext);

  const context = adminContext || facultyContext;
  const { privilegesFaculty, privilegeDeptChair,
          privilegeSecretary, role } = context || {};


  const logout = () => {
    localStorage.removeItem('token');
  }

  useEffect(() => {
    const allNotifications = [];
  
    if (props.type === 'faculty') {
      if (notifications?.teaching_load) {
        const facultyNotifications = notifications.teaching_load
          .map((notif) => ({
            type: 'teaching_load',
            teaching_loads_id: notif.id,
            assigned_by: notif.assigned_by,
            course_description: notif.course_description,
            assigned_date: notif.assigned_date,
            link: notif.course ? '/faculty/courses' : '/faculty/other-submittals',
            state: { course_code: notif.course }
          }));
        allNotifications.push(...facultyNotifications);
      }
  
      if (notifications?.set_documents) {
        const documentNotifications = notifications.set_documents
          .map((notif) => ({
            type: 'set_documents',
            set_documents_id: notif.id,
            assigned_by: notif.assigned_by,
            document_name: notif.document_name,
            assigned_date: notif.assigned_date,
            due_date: notif.due_date,
            course_code: notif.course || '--',
            link: notif.course ? '/faculty/courses' : '/faculty/other-submittals',
            state: { document: notif.document_name, course_code: notif.course }
          }));
        allNotifications.push(...documentNotifications);
      }
  
      if (notifications?.submittals_resubmission) {
        const adminNotifications = notifications.submittals_resubmission
          .map((notif) => ({
            type: 'submittals_resubmission',
            submittals_id: notif.id,
            assigned_by: notif.set_document_data?.assigned_by,
            document_name: notif.document_name,
            resubmission_message: notif.resubmission_message,
            resubmission_date: notif.resubmission_date,
            link: notif.course_code ? '/faculty/courses' : '/faculty/other-submittals',
            state: { document: notif.document_name, course_code: notif.course_code }
          }));
        allNotifications.push(...adminNotifications);
      }
    }
  
    if (props.type === 'admin') {
      if (notifications?.submitted) {
        const adminNotifications = notifications.submitted
          .map((notif) => ({
            type: 'submitted',
            submittals_id: notif.id,
            username: `${notif.user.lastname}, ${notif.user.firstname}`,
            document_name: notif.document_name,
            document_path: notif.document_path,
            status: notif.status,
            submitted_date: notif.submitted_date,
            course_code: notif.set_document_data.course,
            link: `/admin/submitted-requirements`,
            state: { email: notif.user?.email, document: notif.document_name, course_code: notif.set_document_data?.course }
          }));
        allNotifications.push(...adminNotifications);
      }
    }
  
    allNotifications.sort((a, b) => {
      const dateA = new Date(a.assigned_date || a.submitted_date || a.resubmission_date);
      const dateB = new Date(b.assigned_date || b.submitted_date || b.resubmission_date);
  
      return dateB - dateA;  
    });
  
  
    setFormattedNotifications(allNotifications);
  
  }, [notifications, props.userId, props.type]);
  

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
    if (isNotificationOpen) setIsNotificationOpen(false);
  };

  const toggleNotification = () => {
    setIsNotificationOpen((prev) => !prev);
    if (isDropdownOpen) setIsDropdownOpen(false);
  };

  const handleNotified = async ( { teaching_loads_id, set_documents_id, submittals_id, resubmit_id} ) => {
     await submittalsNotified(submittals_id)
     await resubmitCommentsNotified(resubmit_id)
     await setDocumentsNotified(set_documents_id)
     await teachingLoadsNotified(teaching_loads_id)
     await refetchNotifications()
  }

  return (
    <header className={HeaderCSS['header']}>
      <div className={HeaderCSS['header-left-container']}>
        <ul className={HeaderCSS['header-left-info']}>
          <li className={HeaderCSS['name']}>
            <b>{props.currentUsername || '-- --'}</b>
          </li>
          <li className={HeaderCSS['userID']}>
            <i>
              {props.type === 'faculty' ? `Faculty No: ${props.userId || '--'}` : `Admin No: ${props.userId || '--'}`}
            </i>
          </li>
          <li className={HeaderCSS['status']}>
          {role === 'admin_dean' ? 'Dean' : 
            role === 'admin_department_chair' ? 'Department Chair' : 
            role === 'admin_secretary' ? 'Secretary' : 
            role === 'faculty_member' ? 'Faculty Member' : 
          '--'}

          </li>
        </ul>
      </div>

      <div className={HeaderCSS['header-right-container']}>
        <ul className={HeaderCSS['header-right-info']}>

      {( role === 'admin_dean' || role === 'admin_department_chair') && (
        <>
          <li className={HeaderCSS['dropdown']}>
                    <button
                    className={HeaderCSS['dropdown-button']}
                    onClick={() => setisAddAcademicYear(true)}
                    style={{ background: 'none', border: 'none' }}
                  >
                    <FaCalendarPlus style={{ color: 'white', fontSize: '1rem' }} />
                  </button>
                  {isAddAcademicYear && (
                    <AddAcademicYearModal 
                      isAddAcademicOpen={isAddAcademicYear} 
                      isAddAcademicClose={() => setisAddAcademicYear(false)}
                    />
                  )}
          </li>


          <li className={HeaderCSS['dropdown']}>
            <button
              className={HeaderCSS['dropdown-button']}
              onClick={() => setisChangeAcademicYear(true)}
              style={{ background: 'none', border: 'none' }}
              >
              <FaCalendarAlt style={{ color: 'white', fontSize: '1rem' }} />
            </button>
            {isChangeAcademicYear && (
              <ChangeAcademicYearModal 
              isChangeAcademicOpen={isChangeAcademicYear} 
              isChangeAcademicClose={() => setisChangeAcademicYear(false)}
              />
            )}
          </li>
        </>
      )}
          <li className={HeaderCSS['dropdown']} onClick={toggleNotification}>
            {isNotificationOpen ? <FaBell style={{ fontSize: '1.2rem' }} /> : <FaRegBell style={{ fontSize: '1.2rem' }} />}
            <span className={formattedNotifications.length <= 0 ? HeaderCSS['hide'] : 
             role === 'faculty_member' || role === 'secretary' ? `${HeaderCSS['faculty-secretary']} ${HeaderCSS['dropdown-notification-count']}` 
             : HeaderCSS['dropdown-notification-count']
             }>

              {formattedNotifications.length}
            </span>

              <div className={`${HeaderCSS['dropdown-notification']} ${isNotificationOpen ? HeaderCSS['show-notification'] : ''}`}>
                <h4>Reminders</h4>
                {formattedNotifications.length > 0 ? (
                  formattedNotifications.map((notification, index) => (
                    <Link
                    key={index}
                    to={notification.link}
                    state={
                      notification.type === 'set_documents'
                        ? { document: notification.state?.document, selectedCourses: notification.state?.course_code }
                        : notification.type === 'teaching_load'
                        ? { selectedCourses: notification.state?.course_code }
                        : notification.type === 'submitted'
                        ? { email: notification.state?.email, document: notification.state?.document, selectedCourses: notification.state?.course_code }
                        : notification.type === 'submittals_resubmission' 
                        ? { document: notification.state?.document, selectedCourses: notification.state?.course_code }

                        : { email:[], document: [], selectedCourses: [] } 
                    }
                  >
                      <div className={HeaderCSS['notification-item']}>
                        {notification.type === 'submitted' ? (
                          <div 
                            onClick={()=>handleNotified( { submittals_id : notification.submittals_id } )}
                          >
                            <b className={HeaderCSS['text-capitalize']}>{notification.username}</b>
                            <span> submitted </span>
                            <b>{notification.course_code}</b> <span> - </span>
                            <b>{notification.document_name}</b>
                            {notification.submitted_date && <span> at {formatDate(notification.submitted_date)}</span>}
                            <span>.</span>
                          </div>
                        ) : notification.type === 'teaching_load' ? (
                          <div
                            onClick={()=>handleNotified( { teaching_loads_id: notification.teaching_loads_id } )}
                          >
                            <b className={HeaderCSS['text-capitalize']}>{notification.assigned_by}</b>
                            <span> assigned to you the </span>
                            <b>{notification.course_description}</b>
                            {notification.assigned_date && <span> at {formatDate(notification.assigned_date)}</span>}
                            <span>.</span>
                          </div>
                        ) : notification.type === 'set_documents' ? (
                          <div
                            onClick={()=>handleNotified( { set_documents_id:notification.set_documents_id } )}
                          >
                            <b className={HeaderCSS['text-capitalize']}>{notification.assigned_by}</b>
                            <span> reminded you to submit </span>
                            <b>{notification.course_code}</b>  <span> - </span>
                            <b>{notification.document_name}</b>
                            {notification.due_date && <span> due date on {formatDate(notification.due_date)}</span>}
                            <span>.</span>
                          </div>
                        ) : notification.type === 'submittals_resubmission' ? (
                          <div onClick={() => handleNotified({ resubmit_id : notification.submittals_id })}>
                            <b className={HeaderCSS['text-capitalize']}>{notification.assigned_by}</b>
                            's message:<i> "{notification.resubmission_message}" </i>
                              <span> on document </span>
                            <span> reminded you to resubmit the document </span>
                            <b>{notification.document_name}</b>
                            {notification.resubmission_date && <span> due date on {formatDate(notification.resubmission_date)}</span>}
                          </div>
                        
                        ) : null}
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className={HeaderCSS['no-notification']}>No New Notifications</div>
                )}

                <Link to="view-reminder">See All New Reminders</Link>
              </div>           
          </li>

          <li className={HeaderCSS['dropdown']} onClick={toggleDropdown}>
            <BsFilePerson style={{ fontSize: '1.7rem' }} />
            <div className={`${HeaderCSS['dropdown-menu']} ${isDropdownOpen ? HeaderCSS['show'] : ''}`}>
              {(privilegesFaculty?.some(
                 (val) => val.privilege === "viewProfile" && val.privilege_status === "true"
              ) || role === 'admin_dean' || role === 'admin_department_chair' || role === 'admin_secretary') && (
                
                <Link to="my-account">
                  <FiUser className={HeaderCSS['dropdown-menu-icon']} /> My Account
               </Link>
              )}
              <Link to="change-password">
                <FiUnlock className={HeaderCSS['dropdown-menu-icon']} /> Change Password
              </Link>
              <a href={props.logoutPath} onClick={() => logout()}>
                <MdLogout className={HeaderCSS['dropdown-menu-icon']} /> Logout
              </a>
            </div>
          </li>
        </ul>  
  
      </div>
    </header>
  );
};

export default Header;
