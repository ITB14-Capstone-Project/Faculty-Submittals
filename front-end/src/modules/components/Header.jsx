import React, { useState, useEffect } from 'react';
import { FaRegBell, FaBell } from 'react-icons/fa';
import { BsFilePerson } from 'react-icons/bs';
import { FiUser, FiUnlock } from 'react-icons/fi';
import { MdLogout } from 'react-icons/md';
import HeaderCSS from '../styles/Header.module.css';
import { Link } from 'react-router-dom';
import { useFormatDate } from '../hooks/useFormatDate';
import { useFetchNotifications } from '../hooks/notifications/useFetchNotifications';

const Header = (props) => {
  const { formatDate } = useFormatDate();
  const { notifications } = useFetchNotifications(props.type, props.userId);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [formattedNotifications, setFormattedNotifications] = useState([]);

  useEffect(() => {
    const allNotifications = [];
    const currentId = props.userId;
    
    if (props.type === 'faculty') {
      if (notifications?.teaching_load) {
        const facultyNotifications = notifications.teaching_load
          .filter(val => val.user_id === currentId)
          .map((notif) => ({
            type: 'teaching_load',
            assigned_by: notif.assigned_by,
            course_description: notif.course_description,
            assigned_date: notif.assigned_date,
            link: '/faculty/courses',
          }));
        allNotifications.push(...facultyNotifications);
      }
  
      if (notifications?.set_documents) {
        const documentNotifications = notifications.set_documents
          .filter(notif => notif.teaching_load.user_id === currentId)
         
          .map((notif) => ({
            type: 'set_documents',
            assigned_by: notif.assigned_by,
            document_description: notif.document_description,
            assigned_date: notif.assigned_date,
            course_code: notif.teaching_load.course || '--',
            link: '/faculty/courses',
          }));
        allNotifications.push(...documentNotifications);
      }
    }
  
    if (props.type === 'admin') {
      if (notifications?.remind_to_submit) {
        const adminNotifications = notifications.remind_to_submit.map((notif) => ({
          type: 'remind_to_submit',
          username: `${notif.user.lastname}, ${notif.user.firstname}`,
          document_name: notif.document_name,
          document_path: notif.document_path,
          status: notif.status,
          submitted_date: notif.submitted_date,
          link: `/admin/view-reminder`,
        }));
        allNotifications.push(...adminNotifications);
      }
    }
  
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
            {sessionStorage.getItem('userRole').replace('_', ' ').toUpperCase()}
          </li>
        </ul>
      </div>

      <div className={localStorage.getItem('Role') === 'faculty member' ? HeaderCSS['header-right-container'] : HeaderCSS['faculty-header-right-container']}>
        <ul className={HeaderCSS['header-right-info']}>
          <li className={HeaderCSS['dropdown']} onClick={toggleNotification}>
            {isNotificationOpen ? <FaBell style={{ fontSize: '1.2rem' }} /> : <FaRegBell style={{ fontSize: '1.2rem' }} />}
            <span className={formattedNotifications.length <= 0 ? HeaderCSS['hide'] : HeaderCSS['dropdown-notification-count']}>
              {formattedNotifications.length}
            </span>

            <div className={`${HeaderCSS['dropdown-notification']} ${isNotificationOpen ? HeaderCSS['show-notification'] : ''}`}>
              <h4>Reminders</h4>
              {formattedNotifications.length > 0 ? (
                formattedNotifications.map((notification, index) => (
                  <Link key={index} to={notification.link}>
                    <div className={HeaderCSS['notification-item']}>
                      {notification.type === 'remind_to_submit' ? (
                        <>
                          <b className={HeaderCSS['text-capitalize']}>{notification.username}</b>
                          <span> submitted </span>
                          <b>{notification.document_name}</b>
                          {notification.submitted_date && (
                            <span> at {formatDate(notification.submitted_date)}</span>
                          )}
                          <span>.</span>
                        </>
                      ) : notification.type === 'teaching_load' ? (
                        <>
                          <b className={HeaderCSS['text-capitalize']}>{notification.assigned_by}</b>
                          <span> created </span>
                          <b>{notification.course_description}</b>
                          {notification.assigned_date && (
                            <span> at {formatDate(notification.assigned_date)}</span>
                          )}
                          <span>.</span>
                        </>
                      ) : notification.type === 'set_documents' ? (
                        <>
                          <b className={HeaderCSS['text-capitalize']}>{notification.assigned_by}</b>
                          <span> created </span>
                          <b>{notification.document_description}</b>
                          {notification.assigned_date && (
                            <span> at {formatDate(notification.assigned_date)}</span>
                          )}
                          <span>.</span>
                        </>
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
              <Link to="my-account">
                <FiUser className={HeaderCSS['dropdown-menu-icon']} /> My Account
              </Link>
              <Link to="change-password">
                <FiUnlock className={HeaderCSS['dropdown-menu-icon']} /> Change Password
              </Link>
              <a href={props.logoutPath}>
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
