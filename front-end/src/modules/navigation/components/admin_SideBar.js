import React, { useState } from 'react'
import '../../styles/admin_SideBar.css'
import DeptLogo from '../../images/ccs_logo.png'
import { FaChromecast } from 'react-icons/fa'
import { FiLayout } from "react-icons/fi";
import { Link } from 'react-router-dom';

const SideBar = ({setCurrentContent}) => {

    const [rotated, setRotated] = useState(false);

    const handleClick = () => {
      setRotated(!rotated);
    };

    // const handleNavClick = (e, content) => {
    //     e.preventDefault();
    //     setCurrentContent(content); 
    // };

    return (
        <div className='side-bar'>
            <div className='side-bar-header'>
                <img src={DeptLogo}  alt='DeptLogo'/>
                <div>
                    <h5>CCS</h5>
                    <h5>Department</h5>
                </div>
            </div>
            <div className='system-name'>
                <h5>Document Submittals Monitoring System</h5>
            </div>
            <div className='semestral-info'>
                <h4>
                    Second Semester
                    <br/>
                    <span>A.Y. 2024-2025</span>
                </h4>
            </div>
            <nav>
                <div className='nav-item'>
                    <FiLayout style={{fontSize: '1.2rem'}} />
                    <Link to='dashboard'>
                        <span>my dashboard</span>
                    </Link>
                </div>
                    <div className={`nav-item has-sub ${rotated ? 'open' : ''}`} onClick={handleClick}>
                    <FaChromecast style={{fontSize: '1.2rem'}} />
                    <a href='javascript:void(0)'>
                        <span>Faculties</span>
                    </a>
                </div>
                <div className={`courses-sub-item ${rotated ? 'show' : ''}`}>
                    <Link to='faculties/cartagenas'>#101 : CARTAGENAS</Link>
                    <Link to='faculties/atanacio'>#102 : ATANACIO</Link>
                    <Link to='faculties/eusebio'>#103 : EUSEBIO</Link>
                    <Link to='faculties/quitchon'>#104 : QUITCHON</Link>

                </div>
            </nav>
        </div>
    )
}

export default SideBar