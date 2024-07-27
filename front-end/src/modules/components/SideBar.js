import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SideBarCSS from '../styles/SideBar.module.css';
import DeptLogo from '../images/ccs-logo.png';
import { FaChromecast, FaRegClipboard, FaRegFolderOpen, FaUserCog } from 'react-icons/fa';
import { FiLayout } from 'react-icons/fi';

const SideBar = (props) => {
    const semesters = [
        { sem: 'First Semester', schoolYear: ' A.Y. 2023-2024' },
        { sem: 'Second Semester', schoolYear: 'A.Y. 2024-2025' },
        { sem: 'First Semester', schoolYear: ' A.Y. 2024-2025' },
    ];

    const [rotated, setRotated] = useState(false);
    const [selectedItem, setSelectedItem] = useState('');
    // ---SUBJECT TO DEBUG const [toggleHamburger, setToggleHamburger] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        setSelectedItem('');
  
    }, [props.type, props.listMember]);

    /* ---SUBJECT TO DEBUG
    useEffect(()=>{
        if(localStorage.getItem('toggleHamburger') === 'true'){
            setToggleHamburger(true);
            // alert(toggleHamburger);
        } else if(localStorage.getItem('toggleHamburger') === 'false'){
            setToggleHamburger(false);
            // alert(toggleHamburger);

        }
    }, [])

    */

    const handleClick = () => {
        setRotated(!rotated);
    };
   
    const handleNavItemClick = (item) => {
        setSelectedItem(item.title);
        navigate(item.path);

      const getJSON = JSON.stringify({courseCode: item.courseCode, description:item.description});
        
      localStorage.setItem('course', getJSON);
       
    };


    return (
        <div className={SideBarCSS['side-bar']}>
            <div className={SideBarCSS['side-bar-header']}>
                <img src={DeptLogo} alt="DeptLogo" />
                <div>
                    <h5>CCS</h5>
                    <h5>Department</h5>
                </div>
            </div>
            <div className={SideBarCSS['system-name']}>
                <h5>Document Submittals Monitoring System</h5>
            </div>
            <div className={SideBarCSS['semestral-info']}>
                <h4>{semesters[0].sem}</h4>
                <span>{semesters[0].schoolYear}</span>
            </div>
            <nav>
                {props.type === 'faculty' ? (
                    <>
                        <div
                            className={`${SideBarCSS['nav-item']} ${
                                selectedItem === props.sideBarOptions.myDashboard ? SideBarCSS['selected'] : ''
                            }`}
                            onClick={() => handleNavItemClick({ title: props.sideBarOptions.myDashboard, path: 'dashboard' })}
                        >
                            <FiLayout style={{ fontSize: '1.2rem' }} />
                            <Link to="dashboard">
                                <span>{props.sideBarOptions.myDashboard}</span>
                            </Link>
                        </div>
                        <div
                            className={`${SideBarCSS['nav-item']} ${SideBarCSS['has-sub']} 
                                        ${rotated ? SideBarCSS['open'] : ''} 
                                        ${selectedItem === props.sideBarOptions.myCourses ? SideBarCSS['selected'] : ''
                            }`}
                            onClick={() => {
                                handleClick();
                                handleNavItemClick({ title: props.sideBarOptions.myCourses });
                            }}
                        >
                            <FaChromecast style={{ fontSize: '1.2rem' }} />
                            <span>{props.sideBarOptions.myCourses}</span>
                        </div>
                        <div className={`${SideBarCSS['courses-sub-item']} ${rotated ? SideBarCSS['show'] : ''}`}>
                            {props.listMember.map((member) => (
                                <Link
                                    to={member.path}
                                    key={member.id}
                                    className={selectedItem === member.id ? SideBarCSS['selected'] : ''}
                                    onClick={() => handleNavItemClick({ title: member.id, path: member.path, courseCode: member.title, description: member.description  })}
                                >
                                    {`${member.id}: ${member.title}`}
                                </Link>
                            ))}
                        </div>
                    </>
                ) : (
                    <>
                        <div
                            className={`${SideBarCSS['nav-item']} ${
                                selectedItem === props.sideBarOptions.myDashboard.title ? SideBarCSS['selected'] : ''
                            }`}
                            onClick={() => handleNavItemClick(props.sideBarOptions.myDashboard)}
                        >
                            <FiLayout style={{ fontSize: '1.2rem' }} />
                            <Link to={props.sideBarOptions.myDashboard.path}>
                                <span>{props.sideBarOptions.myDashboard.title}</span>
                            </Link>
                        </div>
                        <div className={SideBarCSS['additional-nav-item']}>
                            {localStorage.getItem('Role') !== 'secretary' && (
                                <div
                                    className={`${SideBarCSS['nav-item']} ${
                                        selectedItem === props.sideBarOptions.myFacultyMembers.title
                                            ? SideBarCSS['selected']
                                            : ''
                                    }`}
                                    onClick={() => handleNavItemClick(props.sideBarOptions.myFacultyMembers)}
                                >
                                    <FaChromecast />
                                    <Link to={props.sideBarOptions.myFacultyMembers.path}>
                                        <span>{props.sideBarOptions.myFacultyMembers.title}</span>
                                    </Link>
                                </div>
                            )}

                            <div
                                className={`${SideBarCSS['nav-item']} ${
                                    selectedItem === props.sideBarOptions.userManagement.title ? SideBarCSS['selected'] : ''
                                }`}
                                onClick={() => handleNavItemClick(props.sideBarOptions.userManagement)}
                            >
                                <FaUserCog />
                                <Link to={props.sideBarOptions.userManagement.path}>
                                    <span>{props.sideBarOptions.userManagement.title}</span>
                                </Link>
                            </div>

                            <div
                                className={`${SideBarCSS['nav-item']} ${
                                    selectedItem === props.sideBarOptions.manageRepository.title
                                        ? SideBarCSS['selected']
                                        : ''
                                }`}
                                onClick={() => handleNavItemClick(props.sideBarOptions.manageRepository)}
                            >
                                <FaRegFolderOpen />
                                <Link to={props.sideBarOptions.manageRepository.path}>
                                    <span>{props.sideBarOptions.manageRepository.title}</span>
                                </Link>
                            </div>
                            {localStorage.getItem('Role') !== 'secretary' && (
                                <div
                                    className={`${SideBarCSS['nav-item']} ${
                                        selectedItem === props.sideBarOptions.manageReminders.title
                                            ? SideBarCSS['selected']
                                            : ''
                                    }`}
                                    onClick={() => handleNavItemClick(props.sideBarOptions.manageReminders)}
                                >
                                    <FaRegClipboard />
                                    <Link to={props.sideBarOptions.manageReminders.path}>
                                        <span>{props.sideBarOptions.manageReminders.title}</span>
                                    </Link>
                                </div>
                            )}

                            {/* 
                                Uncomment and revise as needed:
                                <div className={`nav-item ${selectedItem === 'generate-report' ? 'selected' : ''}`} onClick={() => handleNavItemClick('generate-report')}>
                                    <FaRegFileAlt/> 
                                    <Link to='generate-report'>
                                        <span>Generate Report</span>
                                    </Link>
                                </div> 
                            */}
                        </div>
                    </>
                )}
            </nav>
        </div>
    );
};

export default SideBar;
