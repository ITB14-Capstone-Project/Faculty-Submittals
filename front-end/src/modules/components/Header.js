import React, { useState } from 'react';
import { FaRegBell, FaBell } from "react-icons/fa";
import { BsFilePerson } from "react-icons/bs";
import { FiUser, FiUnlock } from "react-icons/fi";
import { MdLogout } from "react-icons/md";
import '../styles/Header.css';
import { Link } from 'react-router-dom';

const Header = (props) => {
  const [isShow, setIsShow] = useState(false);
  const [isShowNotification, setIsShowNotification] = useState(false);
  const notifications= [
    { id: 1, message: 'OBTLP', dueDate: ' is due on June 1, 2024', link: '#' },
    { id: 2, message: 'Exam', dueDate: ' is due on June 2, 2024', link: '#' },
    { id: 3, message: 'Quizzes', dueDate: ' is due on June 3, 2024', link: '#' },
    { id: 4, message: 'Learning Materials', dueDate: ' is due on June 4, 2024', link: '#' },
    { id: 5, message: 'Portfolio', dueDate:' is due on June 5, 2024', link: '#' }
  ];

  const toggleDropDown = () => {
    setIsShow(!isShow);
    if (isShowNotification) {
      setIsShowNotification(false);
    }
  }

  const toggleNotification = () => {
    setIsShowNotification(!isShowNotification);
    if (isShow) {
      setIsShow(false);
    }
  }

  const handleLogout = (event) => {
    event.preventDefault(); 
    setTimeout(() => {
      window.location.href = props.logoutPath;
    }, 1000); 
  };

  return (
    <header>
      <div className='header-left-container'>
        <ul className='header-left-info'>
          <li className='name'>
            <b>{props.currentUsername}</b>
          </li>
          <li className='userID'>
            <i>{props.userType}. 123456</i>
          </li>
          <li className='status'>
            {props.type}
          </li>
        </ul>
      </div>
      <div className='header-right-container'>
        <ul className='header-right-info'>
          {
            props.type === 'faculty' &&
            <li className='dropdown' onClick={toggleNotification}>
              {
                isShowNotification ? 
                <FaBell style={{fontSize: '1.2rem'}} /> 
                :
                <FaRegBell style={{fontSize: '1.2rem'}} />
              }
              <div className={`dropdown-notification ${isShowNotification ? 'show-notification':''}`}>
                <h4>Reminders</h4>
                {
                  notifications.length === 0 ? <p>No New Notifications</p> : 
                  (
                    <>
                      {
                        notifications.map(reminder => (
                          <Link key={reminder.id} to={reminder.link}><b>{reminder.message}</b>
                          {reminder.dueDate}</Link>
                        ))
                      }
                      <Link to="view-reminder">See All New Reminder</Link>
                    </>
                  )
                }
              </div>
            </li>
          }
         
            <li className='dropdown' onClick={toggleDropDown}>
              <BsFilePerson style={{fontSize: '1.7rem'}} />
              <div className={`dropdown-menu ${isShow ? 'show':''}`}>
                { 
                  props.type === 'faculty' &&
                  <>
                    <Link to="my-account">
                      <FiUser className='dropdown-menu-icon' /> My Account
                    </Link> 
                    <Link to="change-password">
                      <FiUnlock className='dropdown-menu-icon' /> Change Password
                    </Link>
                  </>
                }
                 
                <a href={props.logoutPath} onClick={handleLogout}><MdLogout className='dropdown-menu-icon' /> Logout</a>
              </div>
            </li>
        </ul>
      </div>
    </header>
  )
}

export default Header;
