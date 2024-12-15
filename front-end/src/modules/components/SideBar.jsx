import React, { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import SideBarCSS from "../styles/SideBar.module.css";
import MyCoursesCSS from "../styles/MyCourses.module.css";
import DeptLogo from "../images/ccs-logo.png";
import {
  FaChromecast,
  FaRegFolderOpen,
  FaUserCog,
  FaChalkboardTeacher,
  FaCalendarAlt,
  FaKey,
  FaRegFileAlt,
  FaCompass,
  FaUser,
  FaUsers,
  FaFileAlt,
  FaRegEdit,
  FaCog,
  FaGraduationCap
} from "react-icons/fa";
import { FaFileCirclePlus } from "react-icons/fa6";
import { FiLayout } from "react-icons/fi";
import { AiOutlineFileDone } from "react-icons/ai";
import { AuthContext as AdminContext } from "../major_class/Admin_UI";
import { AuthContext as FacultyContext } from "../minor_class/Faculty_UI";


const SideBar = (props) => {
  
  const facultyContext = useContext(FacultyContext) || {};
  const adminContext = useContext(AdminContext) || {};
  
  const context = adminContext?.role ? adminContext : facultyContext;

  const {
    privilegesFaculty = [],
    privilegeDeptChair = [],
    privilegeSecretary = [],
    role = "",
    currentAcademicYear = "",
  } = context;

  console.log(privilegesFaculty);

    const [ semesters, setSemester] = useState([{
        sem: '',
        schoolYear: ''
      }]);

  // const semesters = [
  //   { sem: "First Semester", schoolYear: " A.Y. 2023-2024" },
  //   { sem: "Second Semester", schoolYear: "A.Y. 2024-2025" },
  //   { sem: "First Semester", schoolYear: " A.Y. 2024-2025" },
  // ];

  const [rotated, setRotated] = useState(false);
  const [selectedItem, setSelectedItem] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setSelectedItem("");
    if (currentAcademicYear) {

      const data = {
        semester: currentAcademicYear.semester ==='first_semester' ? 'First Semester' :
          currentAcademicYear.semester === 'second_semester' ? 'Second Semester' : '' ,

        schoolYear: `A.Y. ${currentAcademicYear.start_year} - ${currentAcademicYear.end_year}`
      }
      setSemester({
        semester: data.semester,
        schoolYear: data.schoolYear
      });
    }
    
  }, [props.type, props.listMember, currentAcademicYear]);

  const handleClick = () => {
    setRotated(!rotated);
  };

  const handleNavItemClick = (item) => {
    setSelectedItem(item.title);
    navigate(item.path);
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
      {currentAcademicYear?.semester  ? 
      (
        <div className={SideBarCSS["semestral-info"]}>
          <h4>{semesters.semester}</h4>
          <span>{semesters.schoolYear}</span>
        </div>
      )
      :
      ( 
          <span 
            style={{  marginBottom: '10px' }}
            className={MyCoursesCSS['academic-year-empty']}
          >
          "No Academic Year Assigned!"
          </span>
      )}
      
      <nav>
        {props.type === "faculty" ? (
          <>
            {/* Faculty dashboard access */}
            {privilegesFaculty.some(
              (val) =>
                val.privilege === "viewDashboard" &&
                val.privilege_status === "true"
            ) && (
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
            )}

            {/* Faculty submit documents access */}
            {privilegesFaculty.some(
              (val) =>
                val.privilege === "submitDocuments" &&
                val.privilege_status === "true"
            ) && (
              <div
                className={`${SideBarCSS["nav-item"]} ${
                  SideBarCSS["has-sub"]
                } ${rotated ? SideBarCSS["open"] : ""} ${
                  selectedItem === props.sideBarOptions.myCourses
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
            )}

            <div
              className={`${SideBarCSS["nav-item"]} ${
                selectedItem === props.sideBarOptions.otherSubmittals
                  ? SideBarCSS["selected"]
                  : ""
              }`}
              onClick={() => {
                handleClick();
                handleNavItemClick({
                  title: props.sideBarOptions.otherSubmittals,
                  path: "/faculty/other-submittals",
                });
              }}
            >
              <FaUsers className={SideBarCSS["icons"]} />
              <Link to="/faculty/other-submittals">
                <span>
                  <p className={SideBarCSS["hide"]}>
                    {props.sideBarOptions.otherSubmittals}
                  </p>
                </span>
              </Link>
            </div>

            <div
              className={`${SideBarCSS["nav-item"]} ${
                selectedItem === props.sideBarOptions.documentsTemplate
                  ? SideBarCSS["selected"]
                  : ""
              }`}
              onClick={() => {
                handleClick();
                handleNavItemClick({
                  title: props.sideBarOptions.documentsTemplate,
                  path: "/faculty/documents-template",
                });
              }}
            >
              <FaFileAlt className={SideBarCSS["icons"]} />
              <Link to="/faculty/documents-template">
                <span>
                  <p className={SideBarCSS["hide"]}>
                    {props.sideBarOptions.documentsTemplate}
                  </p>
                </span>
              </Link>
            </div>

            <div
              className={`${SideBarCSS["nav-item"]} ${
                selectedItem === props.sideBarOptions.manageMyMastery
                  ? SideBarCSS["selected"]
                  : ""
              }`}
              onClick={() => {
                handleClick();
                handleNavItemClick({
                  title: props.sideBarOptions.manageMyMastery,
                  path: "/faculty/manage-my-mastery",
                });
              }}
            >
              < FaGraduationCap className={SideBarCSS["icons"]} />
              <Link to="/faculty/manage-my-mastery">
                <span>
                  <p className={SideBarCSS["hide"]}>
                    {props.sideBarOptions.manageMyMastery}
                  </p>
                </span>
              </Link>
            </div>
          </>
        ) : (
          <>
            {/* Admin Secretary/Dept Chair dashboard access */}
            {((privilegeSecretary?.some(
              (val) =>
                val.privilege === "viewDashboard" &&
                val.privilege_status === "true"
            ) &&
              privilegeDeptChair.some(
                (val) =>
                  val.privilege === "viewDashboard" &&
                  val.privilege_status === "true"
              )) ||
              role === "admin_dean") && (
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
            )}

            {/* Admin Secretary/Dept Chair manage academic year access */}
            {((privilegeSecretary?.some(
              (val) =>
                val.privilege === "manageAcademicTracker" &&
                val.privilege_status === "true"
            ) &&
              privilegeDeptChair.some(
                (val) =>
                  val.privilege === "manageAcademicTracker" &&
                  val.privilege_status === "true"
              )) ||
              role === "admin_dean") && (
              <div
                className={`${SideBarCSS["nav-item"]} ${
                  selectedItem ===
                  props.sideBarOptions.manageAcademicTracker.title
                    ? SideBarCSS["selected"]
                    : ""
                }`}
                onClick={() =>
                  handleNavItemClick(props.sideBarOptions.manageAcademicTracker)
                }
              >
                <FaCompass className={SideBarCSS["icons"]} />
                <Link to={props.sideBarOptions.manageAcademicTracker.path}>
                  <span>
                    <p className={SideBarCSS["hide"]}>
                      {props.sideBarOptions.manageAcademicTracker.title}
                    </p>
                  </span>
                </Link>
              </div>
            )}

            {/* Admin/Dept Chair set documents access */}
            {(privilegeDeptChair?.some(
              (val) =>
                val.privilege === "setDocuments" &&
                val.privilege_status === "true"
            ) ||
              role === "admin_dean") && (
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
                    <p className={SideBarCSS["hide"]}>
                      {props.sideBarOptions.setDocuments.title}
                    </p>
                  </span>
                </Link>
              </div>
            )}

            {/* Admin/Dept Chair manage teaching load access */}
            {(privilegeDeptChair?.some(
              (val) =>
                val.privilege === "manageTeachingLoad" &&
                val.privilege_status === "true"
            ) ||
              role === "admin_dean") && (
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
                    <p className={SideBarCSS["hide"]}>
                      {props.sideBarOptions.manageTeachingLoad.title}
                    </p>
                  </span>
                </Link>
              </div>
            )}

            {/* Additional admin/Dept Chair options */}
            <div className={SideBarCSS["additional-nav-item"]}>
              {/* Manage submitted requirements */}
              {(privilegeDeptChair?.some(
                (val) =>
                  val.privilege === "manageSubmittedRequirements" &&
                  val.privilege_status === "true"
              ) ||
                role === "admin_dean") && (
                <div
                  className={`${SideBarCSS["nav-item"]} ${
                    selectedItem ===
                    props.sideBarOptions.submittedRequirements.title
                      ? SideBarCSS["selected"]
                      : ""
                  }`}
                  onClick={() =>
                    handleNavItemClick(
                      props.sideBarOptions.submittedRequirements
                    )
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
              )}

              {/* Manage users */}
              {(privilegeDeptChair?.some(
                (val) =>
                  val.privilege === "manageUsers" &&
                  val.privilege_status === "true"
              ) ||
                role === "admin_dean") && (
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
                      <p className={SideBarCSS["hide"]}>
                        {props.sideBarOptions.userManagement.title}
                      </p>
                    </span>
                  </Link>
                </div>
              )}

              {/* Manage repository */}
              {(privilegeDeptChair?.some(
                (val) =>
                  val.privilege === "manageRepository" &&
                  val.privilege_status === "true"
              ) ||
                role === "admin_dean") && (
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
                      <p className={SideBarCSS["hide"]}>
                        {props.sideBarOptions.manageRepository.title}
                      </p>
                    </span>
                  </Link>
                </div>
              )}

              <div
                className={`${SideBarCSS["nav-item"]} ${
                  selectedItem ===
                  props.sideBarOptions.manageDocumentTemplate.title
                    ? SideBarCSS["selected"]
                    : ""
                }`}
                onClick={() =>
                  handleNavItemClick(
                    props.sideBarOptions.manageDocumentTemplate
                  )
                }
              >
                <FaRegEdit className={SideBarCSS["icons"]} />
                <Link to={props.sideBarOptions.manageDocumentTemplate.path}>
                  <span>
                    <p className={SideBarCSS["hide"]}>
                      {props.sideBarOptions.manageDocumentTemplate.title}
                    </p>
                  </span>
                </Link>
              </div>

              {(privilegeDeptChair?.some(
                (val) =>
                  val.privilege === "manageUnits" &&
                  val.privilege_status === "true"
              ) ||
                role === "admin_dean") && (
              <div
                className={`${SideBarCSS["nav-item"]} ${
                  selectedItem ===
                  props.sideBarOptions.manageUnits.title
                    ? SideBarCSS["selected"]
                    : ""
                }`}
                onClick={() =>
                  handleNavItemClick(
                    props.sideBarOptions.manageUnits
                  )
                }
              >
                <FaCog className={SideBarCSS["icons"]} />
                <Link to={props.sideBarOptions.manageUnits.path}>
                  <span>
                    <p className={SideBarCSS["hide"]}>
                      {props.sideBarOptions.manageUnits.title}
                    </p>
                  </span>
                </Link>
              </div>
            )}

            {(privilegeDeptChair?.some(
                (val) =>
                  val.privilege === "manageMastery" &&
                  val.privilege_status === "true"
              ) ||
                role === "admin_dean") && (
              <div
                className={`${SideBarCSS["nav-item"]} ${
                  selectedItem ===
                  props.sideBarOptions.manageMastery.title
                    ? SideBarCSS["selected"]
                    : ""
                }`}
                onClick={() =>
                  handleNavItemClick(
                    props.sideBarOptions.manageMastery
                  )
                }
              >
                <FaGraduationCap className={SideBarCSS["icons"]} />
                <Link to={props.sideBarOptions.manageMastery.path}>
                  <span>
                    <p className={SideBarCSS["hide"]}>
                      {props.sideBarOptions.manageMastery.title}
                    </p>
                  </span>
                </Link>
              </div>
            )}

              {/* Manage privileges */}
              {role === "admin_dean" && (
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
                      <p className={SideBarCSS["hide"]}>
                        {props.sideBarOptions.managePrivileges.title}
                      </p>
                    </span>
                  </Link>
                </div>
              )}

              {(privilegeDeptChair?.some(
                (val) =>
                  val.privilege === "generateReports" &&
                  val.privilege_status === "true"
              ) ||
                role === "admin_dean") && (
                <div
                  className={`${SideBarCSS["nav-item"]} ${
                    selectedItem === props.sideBarOptions.generateReport.title
                      ? SideBarCSS["selected"]
                      : ""
                  }`}
                  onClick={() =>
                    handleNavItemClick(props.sideBarOptions.generateReport)
                  }
                >
                  <FaRegFileAlt className={SideBarCSS["icons"]} />
                  <Link to={props.sideBarOptions.generateReport.path}>
                    <span>
                      <p className={SideBarCSS["hide"]}>
                        {props.sideBarOptions.generateReport.title}
                      </p>
                    </span>
                  </Link>
                </div>
              )}
            </div>
          </>
        )}
      </nav>
    </div>
  );
};

export default SideBar;
