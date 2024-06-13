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
                  <FaBell style={{fontSize: '1.2rem'}} /> :
                  <FaRegBell style={{fontSize: '1.2rem'}} />
                }
                <div className={`dropdown-notification ${isShowNotification ? 'show-notification':''}`}>
                  <h4>Notifications</h4>
                  <Link to="/notifications">No New Notifications</Link>
                  <Link to="/all-notifications">See All Notifications</Link>
                </div>
              </li>
          }
         
            <li className='dropdown' onClick={toggleDropDown}>
              <BsFilePerson style={{fontSize: '1.7rem'}} />
              <div className={`dropdown-menu ${isShow ? 'show':''}`}>
                  { props.type === 'faculty' &&
                    <Link to="my-account"><FiUser className='dropdown-menu-icon' /> My Account</Link> 
                  }

                  { props.type === 'faculty' &&
                    <Link to="change-password"><FiUnlock className='dropdown-menu-icon' /> Change Password</Link>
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
