import React, { useState } from 'react';
import { FaRegBell, FaBell } from "react-icons/fa";
import { BsFilePerson } from "react-icons/bs";
import { FiUser, FiUnlock} from "react-icons/fi";
import { MdLogout } from "react-icons/md";
import HeaderCSS from '../styles/Header.module.css';
import { Link } from 'react-router-dom';


const Header = (props) => {
  const [isShow, setIsShow] = useState(false);
  const [isShowNotification, setIsShowNotification] = useState(false);

  const [notifications, setNotifications] = useState([
    { id: 1, message: 'OBTLP', dueDate: ' is due on June 1, 2024', link: '#' },
    { id: 2, message: 'Exam', dueDate: ' is due on June 2, 2024', link: '#' },
    { id: 3, message: 'Quizzes', dueDate: ' is due on June 3, 2024', link: '#' },
    { id: 4, message: 'Learning Materials', dueDate: ' is due on June 4, 2024', link: '#' },
    { id: 5, message: 'Portfolio', dueDate:' is due on June 5, 2024', link: '#' }
  ]);
  
  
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

  const handleClickedNotification = (reminderId) =>  {
    setNotifications(notifications.filter((_,index)=> index !== reminderId));
  };

  

  const handleLogout = async (event) => {
    event.preventDefault(); 

     const res = await fetch("http://127.0.0.1:8000/api/logout", {
      method: 'GET', 
        headers:{
          'Accept': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
    });

    const data  = await res.json();


    if(!res.ok){
      if(data.message){
        alert(data.message);
      }
      return;
    } else {
      if(data.message){
        alert(data.message);
      }
    }


    setTimeout(() => {

      localStorage.removeItem('token');
      localStorage.removeItem('Role');
      localStorage.removeItem('selectedFolder');
      localStorage.removeItem('FacultyMemberList');
      localStorage.removeItem('course');
      window.location.href = props.logoutPath;
     

    }, 1000); 
  };

  return (
    <header className ={HeaderCSS['header']}>

      <div className={HeaderCSS['header-left-container']}>
        <ul className={HeaderCSS['header-left-info']}>
          <li className={HeaderCSS['name']}>
            {props.currentUsername ? (<b> {props.currentUsername} </b>): '-- --' }
          </li>
          <li className={HeaderCSS['userID']}>
            <i>{props.type === 'faculty' ? `Faculty No: ${props.userId || '--'}` : `Admin No:  ${props.userId || '--'}`}</i>
          </li>
          <li className={HeaderCSS['status']}>
            {localStorage.getItem('Role')}
          </li>
        </ul>
      </div>
      <div className={localStorage.getItem('Role') === 'faculty member' ? HeaderCSS['header-right-container'] : HeaderCSS['faculty-header-right-container']}>
        <ul className={HeaderCSS['header-right-info']}>
      
              <li className= {HeaderCSS['dropdown']} onClick={toggleNotification}>
              {
                isShowNotification ?               
                   <FaBell style={{fontSize: '1.2rem'}} /> : <FaRegBell style={{fontSize: '1.2rem'}} />          
              }
             <li className={notifications.length === 0 ? HeaderCSS['hide'] : HeaderCSS['dropdown-notification-count']}>
                {notifications.length > 0 && notifications.length}
            </li>

              <div className={`${HeaderCSS['dropdown-notification']} ${isShowNotification ? `${HeaderCSS['show-notification']}` :''}`}
>
                <h4>Reminders</h4>
                {notifications.length === 0 ? <Link>No New Notifications</Link> : 
                  (
                    <>
                      {notifications.map((reminder, index) => (
                          <Link to={reminder.link} >       
                            <button onClick={()=> {handleClickedNotification(index)}}>
                              <b>{reminder.message}</b>
                              {reminder.dueDate}
                            </button>
                          </Link>
                        ))
                      }
                      <Link to="view-reminder">See All New Reminder</Link>
                    </>
                  )
                }
              </div>
            </li>
          
         
            <li className={HeaderCSS['dropdown']} onClick={toggleDropDown}>
              <BsFilePerson style={{fontSize: '1.7rem'}} />
              <div className={`${HeaderCSS['dropdown-menu']} ${isShow ? HeaderCSS['show'] :''}`}>
                             
                    <Link to="my-account">
                      <FiUser className={HeaderCSS['dropdown-menu-icon']} /> My Account
                    </Link> 
                    <Link to="change-password">
                      <FiUnlock className={HeaderCSS['dropdown-menu-icon']} /> Change Password
                    </Link>
                   
                <a href={props.logoutPath} onClick={handleLogout}><MdLogout className={HeaderCSS['dropdown-menu-icon']} /> Logout</a>
              </div>
            </li>
        </ul>
      </div>
    </header>
  )
}

export default Header;
