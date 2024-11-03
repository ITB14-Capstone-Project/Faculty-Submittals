import React, { useState, useEffect, useContext } from 'react';
import { FaRegBell, FaBell } from "react-icons/fa";
import { BsFilePerson } from "react-icons/bs";
import { FiUser, FiUnlock } from "react-icons/fi";
import { MdLogout } from "react-icons/md";
import HeaderCSS from '../styles/Header.module.css';
import { Link } from 'react-router-dom';
import { AuthContext } from '../minor_class/Faculty_UI';
import { useFormatDate } from '../hooks/useFormatDate';

const Header = (props) => {
  const { formatDate } = useFormatDate()
  const [isShow, setIsShow] = useState(false);
  const [isShowNotification, setIsShowNotification] = useState(false);
  const [notifications, setNotifications] = useState([]);
  
  const contextValue = useContext(AuthContext);
  const id = props.type === 'admin' ? null : contextValue.id; 

  useEffect(() => {
    const allNotifications = Object.values(props.setDocumentsInfo || {});
    
    const formattedNotifications = allNotifications.map(notif => {
      const isUserNotification = props.type !== 'admin' && notif.teaching_load.user_id === id;
      return props.type === 'admin' || isUserNotification
        ? {
            id: notif.id,
            courseCode: notif.course,
            documentName: notif.document_name,
            dueDate: notif.due_date, 
            link: `/admin/view-reminder`, 
          }
        :  {
          id: notif.id,
          courseCode: notif.course,
          documentName: notif.document_name,
          dueDate: notif.due_date, 
          link: `/faculty/view-reminder`, 
        };
    }).filter(Boolean); 

    setNotifications(formattedNotifications);
  }, [props.setDocumentsInfo, props.type, id]);

  const handleClickedNotification = (id) => {
    setNotifications(prevNotifications => prevNotifications.filter(notification => notification.id !== id));
  };

  const toggleDropDown = () => {
    setIsShow(prev => !prev);
    if (isShowNotification) {
      setIsShowNotification(false);
    }
  };


  const toggleNotification = () => {
    setIsShowNotification(prev => !prev);
  };

  return (
    <header className={HeaderCSS['header']}>
      <div className={HeaderCSS['header-left-container']}>
        <ul className={HeaderCSS['header-left-info']}>
          <li className={HeaderCSS['name']}><b>{props.currentUsername || '-- --'}</b></li>
          <li className={HeaderCSS['userID']}>
            <i>{props.type === 'faculty' ? `Faculty No: ${props.userId || '--'}` : `Admin No: ${props.userId || '--'}`}</i>
          </li>
          <li className={HeaderCSS['status']}>
            {sessionStorage.getItem('userRole').replace("_", " ").toUpperCase()}
          </li>
        </ul>
      </div>

      <div className={localStorage.getItem('Role') === 'faculty member' ? HeaderCSS['header-right-container'] : HeaderCSS['faculty-header-right-container']}>
        <ul className={HeaderCSS['header-right-info']}>
          <li className={HeaderCSS['dropdown']} onClick={toggleNotification}>
            {isShowNotification ? <FaBell style={{ fontSize: '1.2rem' }} /> : <FaRegBell style={{ fontSize: '1.2rem' }} />}
            <span className={notifications.length <= 0 ? HeaderCSS['hide'] : HeaderCSS['dropdown-notification-count']}>
              {notifications.length}
            </span>

            <div className={`${HeaderCSS['dropdown-notification']} ${isShowNotification ? HeaderCSS['show-notification'] : ''}`}>
              <h4>Reminders</h4>
              {notifications.length > 0 ? (
                notifications.map(notification => (
                  <Link key={notification.id} to={notification.link} onClick={() => handleClickedNotification(notification.id)}>
                    <div>
                      <b>{notification.courseCode}</b> - {notification.documentName} is due on {notification.dueDate}
                    </div>
                  </Link>
                ))
              ) : (
                <div className={HeaderCSS['no-notification']}>No New Notifications</div>
              )}
              <Link to="view-reminder">See All New Reminders</Link>
            </div>
          </li>

          <li className={HeaderCSS['dropdown']} onClick={toggleDropDown}>
            <BsFilePerson style={{ fontSize: '1.7rem' }} />
            <div className={`${HeaderCSS['dropdown-menu']} ${isShow ? HeaderCSS['show'] : ''}`}>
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
}

export default Header;
