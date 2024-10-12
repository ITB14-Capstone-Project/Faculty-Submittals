import React, { useState, useEffect } from 'react';
import { FaRegBell, FaBell } from "react-icons/fa";
import { BsFilePerson } from "react-icons/bs";
import { FiUser, FiUnlock } from "react-icons/fi";
import { MdLogout } from "react-icons/md";
import HeaderCSS from '../styles/Header.module.css';
import { Link } from 'react-router-dom';

const Header = (props) => {
  const [isShow, setIsShow] = useState(false);
  const [isShowNotification, setIsShowNotification] = useState(false);
  
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const allNotifications = Object.values(props.assignedLoadsInfo || {});
    
    const filteredNotifications = props.type === 'admin' ? allNotifications : allNotifications.filter(notif => notif.facultyId === 0);
    
    setNotifications(filteredNotifications);
  }, [props.assignedLoadsInfo, props.type]);

  const handleClickedNotification = (folderId) => {
    setNotifications(prevNotifications => prevNotifications.filter(notification => notification.folderId !== folderId));
  };

  const toggleDropDown = () => {
    setIsShow(prev => !prev);
    if (isShowNotification) {
      setIsShowNotification(false);
    }
  };

  const toggleNotification = () => {
    setIsShowNotification(prev => !prev);
    if (isShow) {
      setIsShow(false);
    }
  };

  return (
    <header className={HeaderCSS['header']}>
      <div className={HeaderCSS['header-left-container']}>
        <ul className={HeaderCSS['header-left-info']}>
          <li className={HeaderCSS['name']}>
            <b>{props.currentUsername || '-- --'}</b>
          </li>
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
                notifications.map((reminder, index) => (
                  <Link key={index} to={reminder.link}>
                    <div onClick={() => handleClickedNotification(reminder.folderId)}>
                      <b>{reminder.courseCode}</b>
                      {` is due on ${'update mo to'}`}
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
