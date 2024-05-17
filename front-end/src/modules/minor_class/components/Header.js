import React from 'react';
import { FaRegBell } from "react-icons/fa";
import { BsFilePerson } from "react-icons/bs";
import '../styles/Header.css';

const Header = () => {
  return (
    <header>
        <div className='header-left-container'>
          <ul className='header-left-info'>
            <li className='faculty-name'>
              <b>Joseph D. Cartagenas</b>
            </li>
            <li className='faculty-number'>
              <i>Faculty No. 123456</i>
            </li>
            <li className='faculty-status'>
              DONE
            </li>
          </ul>
        </div>
        <div className='header-right-container'>
          <ul className='header-right-info'>
            <li>
              <FaRegBell style={{fontSize: '1.2rem'}} />
            </li>
            <li>
              <BsFilePerson style={{fontSize: '1.7rem'}} />
            </li>
          </ul>
        </div>
    </header>
  )
}

export default Header