import React, { useState } from 'react';
import '../styles/SideBar.css';
import DeptLogo from '../images/ccs-logo.png';
import { FaChromecast, FaRegClipboard, FaRegFolderOpen, FaRegFileAlt } from 'react-icons/fa';
import { FiLayout } from "react-icons/fi";
import { RiAddCircleLine } from 'react-icons/ri';
import { Link } from 'react-router-dom';

const SideBar = (props) => {

    const [rotated, setRotated] = useState(false);
    const [selectedItem, setSelectedItem] = useState('');

    const handleClick = () => {
      setRotated(!rotated);
    };

    const handleNavItemClick = (item) => {
        setSelectedItem(item);
    };

    return (
        <div className='side-bar'>
            <div className='side-bar-header'>
                <img src={DeptLogo} alt="DeptLogo"/>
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
                <div 
                    className={`nav-item ${selectedItem === 'my dashboard' ? 'selected' : ''}`} 
                    onClick={() => handleNavItemClick('my dashboard')}
                >
                    <FiLayout style={{fontSize: '1.2rem'}} />
                    <Link to='dashboard'>
                        <span>my dashboard</span>
                    </Link>
                </div>
                {props.type !== 'admin' && (
                    <div 
                        className={`nav-item has-sub ${rotated ? 'open' : ''} ${selectedItem === 'listHeader' ? 'selected' : ''}`} 
                        onClick={() => { handleClick(); handleNavItemClick('listHeader'); }}
                    >
                        <FaChromecast/>
                        <span>
                            {props.listHeader}
                        </span>
                    </div>
                )}
                {props.type !== 'admin' && (
                    <div className={`courses-sub-item ${rotated ? 'show' : ''}`}>
                        {
                            props.listMember.map(member => (
                                <Link 
                                    to={member.path} 
                                    key={member.id}
                                    className={selectedItem === member.id ? 'selected' : ''}
                                    onClick={() => handleNavItemClick(member.id)}
                                >
                                    {`${member.id}: ${member.title}`}
                                </Link>
                            ))
                        }
                    </div>
                )}

                {props.type === 'admin' && (
                    <div className='additional-nav-item'>
                         <div 
                             className={`nav-item ${selectedItem === 'my-faculty-members' ? 'selected' : ''}`} 
                             onClick={() => handleNavItemClick('my-faculty-members')}
                         >
                            <FaChromecast />
                            <Link to='my-faculty-members'>
                                <span >my faculty members</span>
                            </Link>
                        </div>
                        <div 
                            className={`nav-item ${selectedItem === 'manage-submittals' ? 'selected' : ''}`} 
                            onClick={() => handleNavItemClick('manage-submittals')}
                        >
                            <FaRegClipboard/>
                            <Link to='manage-submittals'>
                                <span>manage submittals</span>
                            </Link>
                        </div>
                        <div 
                            className={`nav-item ${selectedItem === 'manage-repository' ? 'selected' : ''}`} 
                            onClick={() => handleNavItemClick('manage-repository')}
                        >
                            <FaRegFolderOpen />
                            <Link to='manage-repository'>
                                <span>manage repository</span>
                            </Link>
                        </div>

                        <div 
                            className={`nav-item ${selectedItem === 'add-requirements' ? 'selected' : ''}`} 
                            onClick={() => handleNavItemClick('add-requirements')}
                        >
                          <RiAddCircleLine/> 
                            <Link to='add-requirements'>
                                <span>Add Requirements</span>
                            </Link>
                        </div>
                        <div 
                            className={`nav-item ${selectedItem === 'generate-report' ? 'selected' : ''}`} 
                            onClick={() => handleNavItemClick('generate-report')}
                        >
                            <FaRegFileAlt/> 
                            <Link to='generate-report'>
                                <span>Generate Report</span>
                            </Link>
                        </div>

                      
                    </div>
                )}
            </nav>
        </div>
    );
};

export default SideBar;
