import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import SideBarCSS from "../styles/SideBar.module.css";
import DeptLogo from "../images/ccs-logo.png";
import {
  FaChromecast,
  FaRegFolderOpen,
  FaUserCog,
  FaChalkboardTeacher,
  FaCalendarAlt,
  FaKey,
} from "react-icons/fa";
import { FaFileCirclePlus } from "react-icons/fa6";
import { FiLayout } from "react-icons/fi";
import { AiOutlineFileDone } from "react-icons/ai";

const SideBar = (props) => {
  const semesters = [
    { sem: "First Semester", schoolYear: " A.Y. 2023-2024" },
    { sem: "Second Semester", schoolYear: "A.Y. 2024-2025" },
    { sem: "First Semester", schoolYear: " A.Y. 2024-2025" },
  ];

  const [rotated, setRotated] = useState(false);
  const [selectedItem, setSelectedItem] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setSelectedItem("");
  }, [props.type, props.listMember]);

  const handleClick = () => {
    setRotated(!rotated);
  };

  const handleNavItemClick = (item) => {
    setSelectedItem(item.title);
    navigate(item.path);

    const getJSON = JSON.stringify({
      courseCode: item.courseCode,
      description: item.description,
    });

    localStorage.setItem("course", getJSON);
  };

  return (
    <div className={SideBarCSS["side-bar"]}>
      <div className={SideBarCSS["side-bar-header"]}>
        <img src={DeptLogo} alt="DeptLogo" />
        <div>
          <h5>CCS</h5>
          <h5>Department</h5>
        </div>
      </div>
      <div className={SideBarCSS["system-name"]}>
        <h5>Document Submittals Monitoring System</h5>
      </div>
      <div className={SideBarCSS["semestral-info"]}>
        <h4>{semesters[0].sem}</h4>
        <span>{semesters[0].schoolYear}</span>
      </div>
      <nav>
        {props.type === "faculty" ? (
          <>
            <div
              className={`${SideBarCSS["nav-item"]} ${
                selectedItem === props.sideBarOptions.myDashboard
                  ? SideBarCSS["selected"]
                  : ""
              }`}
              onClick={() =>
                handleNavItemClick({
                  title: props.sideBarOptions.myDashboard,
                  path: "dashboard",
                })
              }
            >
              <FiLayout className={SideBarCSS["icons"]} />
              <Link to="dashboard">
                <span>
                  <p className={SideBarCSS["hide"]}>
                    {props.sideBarOptions.myDashboard}
                  </p>
                </span>
              </Link>
            </div>
            <div
              className={`${SideBarCSS["nav-item"]} ${SideBarCSS["has-sub"]} 
                                                ${
                                                  rotated
                                                    ? SideBarCSS["open"]
                                                    : ""
                                                } 
                                                ${
                                                  selectedItem ===
                                                  props.sideBarOptions.myCourses
                                                    ? SideBarCSS["selected"]
                                                    : ""
                                                }`}
              onClick={() => {
                handleClick();
                handleNavItemClick({
                  title: props.sideBarOptions.myCourses,
                  path: "/faculty/courses",
                });
              }}
            >
              <FaChromecast className={SideBarCSS["icons"]} />
              <Link to="/faculty/courses">
                <span>
                  <p className={SideBarCSS["hide"]}>
                    {props.sideBarOptions.myCourses}
                  </p>
                </span>
              </Link>
            </div>
            {/* <div className={`${SideBarCSS['courses-sub-item']} ${rotated ? SideBarCSS['show'] : ''}`}>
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
                        </div> */}
          </>
        ) : (
          <>
            <div
              className={`${SideBarCSS["nav-item"]} ${
                selectedItem === props.sideBarOptions.myDashboard.title
                  ? SideBarCSS["selected"]
                  : ""
              }`}
              onClick={() =>
                handleNavItemClick(props.sideBarOptions.myDashboard)
              }
            >
              <FiLayout className={SideBarCSS["icons"]} />
              <Link to={props.sideBarOptions.myDashboard.path}>
                <span>
                  <p className={SideBarCSS["hide"]}>
                    {props.sideBarOptions.myDashboard.title}
                  </p>
                </span>
              </Link>
            </div>

            <div
              className={`${SideBarCSS["nav-item"]} ${
                selectedItem === props.sideBarOptions.manageAcademicYear.title
                  ? SideBarCSS["selected"]
                  : ""
              }`}
              onClick={() =>
                handleNavItemClick(props.sideBarOptions.manageAcademicYear)
              }
            >
              <FaCalendarAlt className={SideBarCSS["icons"]} />
              <Link to={props.sideBarOptions.manageAcademicYear.path}>
                <span>
                  <p className={SideBarCSS["hide"]}>
                    {props.sideBarOptions.manageAcademicYear.title}
                  </p>
                </span>
              </Link>
            </div>

            <div
              className={`${SideBarCSS["nav-item"]} ${
                selectedItem === props.sideBarOptions.setDocuments.title
                  ? SideBarCSS["selected"]
                  : ""
              }`}
              onClick={() =>
                handleNavItemClick(props.sideBarOptions.setDocuments)
              }
            >
              <FaFileCirclePlus className={SideBarCSS["icons"]} />
              <Link to={props.sideBarOptions.setDocuments.path}>
                <span>
                  {" "}
                  <p className={SideBarCSS["hide"]}>
                    {props.sideBarOptions.setDocuments.title}
                  </p>
                </span>
              </Link>
            </div>

            <div
              className={`${SideBarCSS["nav-item"]} ${
                selectedItem === props.sideBarOptions.manageTeachingLoad.title
                  ? SideBarCSS["selected"]
                  : ""
              }`}
              onClick={() =>
                handleNavItemClick(props.sideBarOptions.manageTeachingLoad)
              }
            >
              <FaChalkboardTeacher className={SideBarCSS["icons"]} />
              <Link to={props.sideBarOptions.manageTeachingLoad.path}>
                <span>
                  {" "}
                  <p className={SideBarCSS["hide"]}>
                    {props.sideBarOptions.manageTeachingLoad.title}
                  </p>
                </span>
              </Link>
            </div>

            <div className={SideBarCSS["additional-nav-item"]}>
              <div
                className={`${SideBarCSS["nav-item"]} ${
                  selectedItem === props.sideBarOptions.submittedRequirements.title
                    ? SideBarCSS["selected"]
                    : ""
                }`}
                onClick={() =>
                  handleNavItemClick(props.sideBarOptions.submittedRequirements)
                }
              >
                <AiOutlineFileDone className={SideBarCSS["icons"]} />
                <Link to={props.sideBarOptions.submittedRequirements.path}>
                  <span>
                    <p className={SideBarCSS["hide"]}>
                      {props.sideBarOptions.submittedRequirements.title}
                    </p>
                  </span>
                </Link>
              </div>

              <div
                className={`${SideBarCSS["nav-item"]} ${
                  selectedItem === props.sideBarOptions.userManagement.title
                    ? SideBarCSS["selected"]
                    : ""
                }`}
                onClick={() =>
                  handleNavItemClick(props.sideBarOptions.userManagement)
                }
              >
                <FaUserCog className={SideBarCSS["icons"]} />
                <Link to={props.sideBarOptions.userManagement.path}>
                  <span>
                    {" "}
                    <p className={SideBarCSS["hide"]}>
                      {props.sideBarOptions.userManagement.title}
                    </p>
                  </span>
                </Link>
              </div>

              <div
                className={`${SideBarCSS["nav-item"]} ${
                  selectedItem === props.sideBarOptions.manageRepository.title
                    ? SideBarCSS["selected"]
                    : ""
                }`}
                onClick={() =>
                  handleNavItemClick(props.sideBarOptions.manageRepository)
                }
              >
                <FaRegFolderOpen className={SideBarCSS["icons"]} />
                <Link to={props.sideBarOptions.manageRepository.path}>
                  <span>
                    {" "}
                    <p className={SideBarCSS["hide"]}>
                      {props.sideBarOptions.manageRepository.title}
                    </p>
                  </span>
                </Link>
              </div>

              <div
                className={`${SideBarCSS["nav-item"]} ${
                  selectedItem === props.sideBarOptions.managePrivileges.title
                    ? SideBarCSS["selected"]
                    : ""
                }`}
                onClick={() =>
                  handleNavItemClick(props.sideBarOptions.managePrivileges)
                }
              >
                <FaKey className={SideBarCSS["icons"]} />
                <Link to={props.sideBarOptions.managePrivileges.path}>
                  <span>
                    {" "}
                    <p className={SideBarCSS["hide"]}>
                      {props.sideBarOptions.managePrivileges.title}
                    </p>
                  </span>
                </Link>
              </div>

              {/* {localStorage.getItem('Role') !== 'secretary' && (
                                <div
                                    className={`${SideBarCSS['nav-item']} ${
                                        selectedItem === props.sideBarOptions.manageReminders.title
                                            ? SideBarCSS['selected']
                                            : ''
                                    }`}
                                    onClick={() => handleNavItemClick(props.sideBarOptions.manageReminders)}
                                >
                                    <FaRegClipboard className ={SideBarCSS['icons']} />
                                    <Link to={props.sideBarOptions.manageReminders.path}>
                                        <span><p className={SideBarCSS['hide']}>{props.sideBarOptions.manageReminders.title}</p></span>
                                    </Link>
                                </div>
                            )} */}

              {/* 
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
