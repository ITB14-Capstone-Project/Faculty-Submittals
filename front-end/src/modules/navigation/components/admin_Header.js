
import React, { useState } from 'react';
import { FaRegBell, FaBell, FaSearch } from "react-icons/fa";
import { BsFilePerson } from "react-icons/bs";
import { FiUser, FiUnlock } from "react-icons/fi";
import { MdLogout } from "react-icons/md";
import '../../styles/admin_Header.css';

const Header = () => {

  const [isShow, setIsShow] = useState(false);
  const [isShowNotification, setIsShowNotification] = useState(false);

  const toggleDropDown = () => {
    setIsShow(!isShow);

    if (isShowNotification) {
      setIsShowNotification(!isShowNotification);
    }
  }

  const toggleNotification = () => {
    setIsShowNotification(!isShowNotification);

    if (isShow) {
      setIsShow(!isShow);
    }
  }

  return (
    <header>
        <div className='header-left-container'>
          <ul className='header-left-info'>
            <li className='admin-name'>
              <b>Admin</b>
            </li>
            <li className='admin-number'>
              <i>Admin ID. 7891011</i>
            </li>      
          </ul>
        </div>
        <div className='header-right-container'>
          <ul className='header-right-info'>
          <li>
              <div className="search-container">
                <input type="text" placeholder="Search..." className="search-input" />
                <FaSearch className="search-icon" />
              </div>
            </li>
            <li className='dropdown' onClick={toggleNotification}>
              {
                isShowNotification ? 
                <FaBell style={{fontSize: '1.2rem'}} /> :
                <FaRegBell style={{fontSize: '1.2rem'}} />
              }
              <div className={`dropdown-notification ${isShowNotification ? 'show-notification':''}`}>
                <h4>Notifications</h4>
                <a href='./'>No New Notifications</a>
                <a href='./'>See All Notifications</a>
              </div>
            </li>
            <li className='dropdown' onClick={toggleDropDown}>
              <BsFilePerson style={{fontSize: '1.7rem'}} />
              <div className={`dropdown-menu ${isShow ? 'show':''}`}>
                <a href='https://myaccount.google.com/'><FiUser className='dropdown-menu-icon' /> My Account</a>
                <a href='https://myaccount.google.com/'><FiUnlock className='dropdown-menu-icon' /> Change Password</a>
                <a href='https://myaccount.google.com/'><MdLogout className='dropdown-menu-icon' /> Logout</a>
              </div>
            </li>
          </ul>
        </div>
    </header>
  )
}

export default Header