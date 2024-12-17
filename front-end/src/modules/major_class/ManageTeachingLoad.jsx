import React, { useState, useEffect, useContext } from "react";
import styles from "../styles/SetDocuments.module.css";
import mayCSS from "../styles/ManageAcademicYear.module.css";
import manageUserCSS from "../styles/ManageUser.module.css";
import { IoSearch, IoClose } from "react-icons/io5";
import { FaPlus } from "react-icons/fa";
import MultiSelect from "multiselect-react-dropdown";
import { useSearchBar } from "../hooks/useSearchBar";
import { useCreateCourse } from "../hooks/courses/useCreateCourse";
import { AuthContext } from "./Admin_UI";
import { useFetchCourses } from "../hooks/courses/useFetchCourses";
import UseLoading from "../hooks/useLoading";
import useToggleRecords from "../hooks/useToggleRecords";
import { useCreateTeachingLoad } from "../hooks/teaching-loads/useCreateTeachingLoad";
import { useFetchFacultyMembers } from "../hooks/users/useFetchFacultyMembers";
import { useFormatDate } from "../hooks/useFormatDate";

import { ToastContainer } from 'react-toastify';
import { useToastMessage } from "../hooks/useToastMessage";
import { useConfirmation } from "../hooks/useConfirmation";
import 'react-toastify/dist/ReactToastify.css'; 
import { useUpdateCourse } from "../hooks/courses/useUpdateCourse";
import { useDeleteCourse } from "../hooks/courses/useDeleteCourse";



const Managecourse = () => {
  const { formatDate } = useFormatDate();
  const { notify } = useToastMessage()
  const { showDeleteCourse } = useConfirmation()

  const [isAddLoad, setAddLoad] = useState(false);
  const [isAssigned, setAssigned] = useState(false);
  const [multipleFaculty, setMultipleFaculty] = useState([]);
  const [teachingLoad, setTeachingLoad] = useState({
    course_code: "",
    course_description: "",
    year_level: "",
    semester: "",
    program:"",

    units_lecture: "",
    units_laboratory: "",

    searchTerm: "",
    course: "",
  });

  const [ editCourseContainer, seteditCourseContainer ] = useState({
    id: "",
    user_id: "",
    course_code: "",
    course_description: "",
    year_level: "",
    program: "",
    semester: "",
    created_by: "",
    created_date: "",
    units_lecture: "",
    units_laboratory: "",
  })
  
  const [ isEditCourses, setisEditCourses ] = useState(false)
  const [ selectedProgram, setselectedProgram ] = useState("")
  const [ selectedYearLevel, setselectedYearLevel ] = useState(null)
  const [ selectedSemester, setselectedSemester ] = useState("")
  const { visibleRecords, handleToggleRecords, showAllRecords } = useToggleRecords();
  const { createCourse, createCourseLoading, createCourseSuccess, createCourseError, setCreateCourseError,
    setCreateCourseSuccess } = useCreateCourse();
  
  const { courses, fetchCoursesLoading, refetchCourses } = useFetchCourses();
  const { createTeachingLoad, createTeachingLoadLoading, createTeachingLoadError, createTeachingLoadSuccess,
          setCreateTeachingLoadError, setCreateTeachingLoadSuccess
        } = useCreateTeachingLoad();

  const { updateCourse, updateCourseSuccess, updateCourseError, 
          setUpdateCourseSuccess, setUpdateCourseError  } = useUpdateCourse()
  
  const { deleteCourse, deleteCourseSuccess, setDeleteCourseSuccess } = useDeleteCourse()

  const { facultyMembers, fetchFacultyMembersLoading } = useFetchFacultyMembers();
  const { id, fullname, role, program } = useContext(AuthContext) || {};
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedCourses, setSelectedCourses] = useState([]);
  const { getFilteredData } = useSearchBar();
  const [filteredRecords, setFilteredRecords] = useState([]);

  const currentDate = new Date();
  const formattedDate = currentDate.toISOString().split("T")[0];

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setTeachingLoad((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateInputChange = (e) => {
    const { name, value } = e.target
    seteditCourseContainer((prev)=>({...prev, [name]:value }))
  }
  const handleAddLoad = () => {
    setAddLoad(true);
  };

  const handleCheckboxChange = (e, id) => {
    const isChecked = e.target.checked;
    setSelectedIds((prev) =>
      isChecked ? [...prev, id] : prev.filter((selectedId) => selectedId !== id)
    );
  };

  const handleAssignButtonClick = () => {
    const selected = filteredRecords.filter((course) =>
      selectedIds.includes(course.id)
    );
    setSelectedCourses(selected);
    setAssigned(true);
  };

  useEffect(() => {
    if (!fetchCoursesLoading) {
      const filtered = getFilteredData(teachingLoad.searchTerm, courses.data);
  
      const filteredByDefaults = role === 'admin_program_chair' ?
        filtered.filter(dept => dept.program.includes(program)) 
          .filter((course) => {
            return (
              (selectedProgram ? course.program === selectedProgram : true) &&
              (selectedYearLevel ? course.year_level === selectedYearLevel : true) &&
              (selectedSemester ? course.semester === selectedSemester : true)
            );
          })  :
        filtered.filter((course) => {
          return (
            (selectedProgram ? course.program === selectedProgram : true) &&
            (selectedYearLevel ? course.year_level === selectedYearLevel : true) &&
            (selectedSemester ? course.semester === selectedSemester : true)
          );
        });
  
      if (filteredByDefaults.length === 0) {
        setFilteredRecords([]); 
      } else {
        setFilteredRecords(filteredByDefaults); 
      }
    }
  }, [
    teachingLoad.searchTerm,
    courses.data,
    selectedProgram,
    selectedYearLevel,
    selectedSemester,
    fetchCoursesLoading,
    role,  
    program 
  ]);
  
  

  const handleCreateCourse = async () => {
    const data = {
      user_id: id,
      course_code: teachingLoad.course_code,
      course_description: teachingLoad.course_description,
      year_level: teachingLoad.year_level,
      semester: teachingLoad.semester,
      program: teachingLoad.program,
      units_lecture: teachingLoad.units_lecture,
      units_laboratory: teachingLoad.units_laboratory,
      created_by: fullname,
      created_date: formattedDate,
    };

    const isCreate = await createCourse(data);

    if (isCreate) {
      setAddLoad(false);
      setTeachingLoad({
        course_code: "",
        course_description: "",
        year_level: "",
        semester: "",
        program: "",
        searchTerm: "",
        course: "",
      });

      if (createCourseSuccess) {
        await refetchCourses();
      }
    }
  };

  const handleCreateTeachingLoad = async () => {
    try { 
      const promises = selectedCourses.flatMap(async (course) => {
        return multipleFaculty.map(async (faculty) => {
          const data = {
            user_id: Number(faculty.id), 
            email: faculty.email,
            course: course.course_code,
            course_description: course.course_description,
            assigned_by: fullname,
            assigned_date: formattedDate,

            units_laboratory: course.units_laboratory,
            units_lecture: course.units_lecture
          };
          await createTeachingLoad(data);
        });
      });

      await Promise.all(promises);

      setSelectedCourses([]);
      setSelectedIds([]);
      setAssigned(false); 
    } catch (error) {
      console.error("Error creating teaching loads: ", error);
      notify("error", "There was an error creating the teaching load.");
    }
  };

  const handleModalUpdateCourse= async (coursesData) => {
    setisEditCourses(true);
    seteditCourseContainer(coursesData)
  };

  const handleUpdateCourse = async () =>{

    const data = {
      id: editCourseContainer.id,
      user_id: editCourseContainer.user_id, 
      course_code: editCourseContainer.course_code,
      course_description: editCourseContainer.course_description,
      year_level: editCourseContainer.year_level,
      semester: editCourseContainer.semester,
      program: editCourseContainer.program,
      units_lecture: editCourseContainer.units_lecture,
      units_laboratory: editCourseContainer.units_laboratory,
      created_by: fullname,
      created_date: formattedDate,
    };
    await updateCourse(data.id , data);

    setisEditCourses(false)
  }

  
  const handleDeleteCourse = async (id) => {
    const confirmDelete = await showDeleteCourse();
    if (confirmDelete) {
       await deleteCourse(id)
    }
  };

  useEffect(() => {
    if (createCourseError) {
      notify('error', createCourseError);
      setCreateCourseError(null)
    } else if (createCourseSuccess) {
      notify('success', createCourseSuccess);
      setCreateCourseSuccess(null)

      setTimeout(async () => {
       await refetchCourses();
      }, 2000); 
    } else if (createTeachingLoadSuccess) {
      notify('success', createTeachingLoadSuccess);
      
      setTeachingLoad({
        course_code: "",
        course_description: "",
        searchTerm: "",
        year_level: "",
        semester: "",
        program:"",

        units_lecture: "",
        units_laboratory: "",
        course: "",
      }); 
      setCreateTeachingLoadSuccess(null)
    } else if (createTeachingLoadError) {
      notify('error', createTeachingLoadError);
      setCreateTeachingLoadError(null)
    } else if(updateCourseError){
      notify('error', updateCourseError)
      setUpdateCourseError(null)
    } else if(updateCourseSuccess){
      notify('success', updateCourseSuccess)
      setUpdateCourseSuccess(null)

      setTimeout(async ()=>{
        await refetchCourses()
      }, 5000)

    }else if(deleteCourseSuccess){
      setDeleteCourseSuccess(null)

      setTimeout(async ()=>{
        await refetchCourses()
      }, 1000)
    } 
    
  }, [createCourseSuccess, createCourseError, createTeachingLoadSuccess, createTeachingLoadError, refetchCourses, notify,
      updateCourseError, setUpdateCourseError,
      updateCourseSuccess, setUpdateCourseSuccess,  
      deleteCourseSuccess, setDeleteCourseSuccess
    ]);

  if (fetchCoursesLoading) return <UseLoading />;

  return (
    <div className={styles["main-content"]}>
      <ToastContainer />
      <div className={styles["sub-content"]}>
        <div className={styles["search-container"]}>
          <label htmlFor="search" className={styles["search-label"]}>
            <IoSearch className={styles["search-icon"]} />
            <input
              type="text"
              value={teachingLoad.searchTerm}
              className={styles["search-bar"]}
              id="search"
              name="searchTerm"
              placeholder="Search..."
              onChange={handleInputChange}
            />
          </label>

        </div>
        {role !== "admin_secretary" && (
          <button onClick={handleAddLoad}>
            <FaPlus id={styles["plus-icon"]} />
            Add New Course
          </button>
        )}
      </div>

    <div className={styles["align-dropdown"]}>
  
       <div className={styles["dropdown-program"]}>
        <label htmlFor="program">
            Select Program:
        </label>
          <select id="program" onChange={(e)=>setselectedProgram(e.target.value)}>
              <option value="">Select Here</option>
              <option value="information_technology">Information Technology</option>
              <option value="computer_science">Computer Science</option>
          </select>
        </div>
  
     
      <div className={styles["dropdown-program"]}>
        <label htmlFor="year_level">
            Select Year Level:
        </label>
          <select id="program" onChange={(e)=>setselectedYearLevel(e.target.value)}>
              <option value="">Select Here</option>
              <option value="1">1st Year</option>
              <option value="2">2nd Year</option>
              <option value="3">3rd Year</option>
              <option value="4">4th Year</option>
          </select>
        </div>

        <div className={styles["dropdown-program"]}>
        <label htmlFor="semester">
            Select Semester:
        </label>
          <select id="semester" onChange={(e)=>setselectedSemester(e.target.value)}>
            <option value="">Select Here</option>
            <option value="first_semester">First Semester</option>
            <option value="second_semester">Second Semester</option>
          </select>
          
        </div>
    </div>

    {createTeachingLoadLoading && (
       <div className={styles.modal}>
            <UseLoading height={50} width={50}/>
      </div>
       )}
        <table id={styles["tabular-design"]}>
        <thead>
          <tr>
            <th>
              <div>
                <span>{`Select ${selectedIds.length === 0 ? "" : `(${selectedIds.length})`}`}</span>
                <input
                  type="checkbox"
                  checked={selectedIds.length === filteredRecords.length && filteredRecords.length > 0}
                  onChange={(e) => {
                    const isChecked = e.target.checked;
                    const allIds = filteredRecords.map(course => course.id);
                    setSelectedIds(isChecked ? allIds : []);
                  }}
                  style={{ marginLeft: '10px' }}
                />
              </div>
            </th>
            <th>Course Code</th>
            <th>Units <small>(Lecture)</small></th>
            <th>Units <small>(Laboratory)</small></th>
            <th>Course Description</th>
            <th>Created Date</th>
            <th>Created By</th>
            { role !== "admin_secretary" && ( <th>Action</th> )}
          </tr>
        </thead>
        <tbody>
        {filteredRecords.length > 0 ? (
         filteredRecords.slice(0, visibleRecords)
            .map((course, index) => (
              <tr key={index}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(course.id)}
                    onChange={(e) => handleCheckboxChange(e, course.id)}
                  />
                </td>
                <td>{course.course_code}</td>
                <td style={{ textAlign: 'center' }}>{course.units_lecture}</td>
                <td style={{ textAlign: 'center' }}>{course.units_laboratory}</td>
                <td>{course.course_description}</td>
                <td>{formatDate(course.created_date)}</td>
                <td>{course.created_by}</td>
                { role !== "admin_secretary" && (
                <td style={{ display: 'flex', margin: '0', border: 'none'}}> 
                    <button 
                      className={manageUserCSS.button} 
                      onClick={()=>handleModalUpdateCourse(course)}
                      >Edit
                    </button>
  
                    <button 
                      className={manageUserCSS.button} 
                      style={{ backgroundColor: '#f44336'}}
                      onClick={()=>handleDeleteCourse(course.id)}
                      >Delete
                    </button>
                
                  </td>
                )}
              </tr>
            ))
        ) : (
          <tr>
            <td colSpan="8" style={{ textAlign: "center" }}>
              No records found.
            </td>
          </tr>
        )}
      </tbody>
 
      </table>
  
     
   
      <button
        className={`${styles.button} ${selectedIds.length === 0 ? styles["no-selected"] : styles["assign-to-faculty"]}`}
        onClick={handleAssignButtonClick}
        disabled={selectedIds.length === 0}
      >
        Assign to Faculty
      </button>

      {filteredRecords.length > 10 && (
      <button
        onClick={() => handleToggleRecords(filteredRecords.length)}
        className={`${mayCSS.seeMoreButton} ${styles.button}`}
      >
       {
          showAllRecords 
            ? "See Less" 
            : filteredRecords
                .filter(val => 
                  val.program === selectedProgram 
                  && val.year_level === selectedYearLevel 
                  && val.semester === selectedSemester
                ).length > 10 
                ? `See More (${filteredRecords
                    .filter(val => 
                      val.program === selectedProgram 
                      && val.year_level === selectedYearLevel 
                      && val.semester === selectedSemester
                    ).length - 10})`
                : "See More"
        }
      </button>
    )}

  

      {isAddLoad && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <IoClose
              className={styles.modalClose}
              onClick={() => setAddLoad(false)}
            />
            <h1 className={styles.header}>Adding New Course</h1>

               
            Course Code:
            <input
              type="text"
              name="course_code"
              value={teachingLoad.course_code}
              onChange={handleInputChange}
              placeholder="e.g. CCS101"
              className={styles.inputField}
              required
            />

            Course Description:
            <input
              id="course_description"
              type="text"
              name="course_description"
              value={teachingLoad.course_description}
              onChange={handleInputChange}
              placeholder="e.g. Computer Programming"
              className={styles.inputField}
              required
            />
            <br/> <br/> <br/>
            <label htmlFor="program">
                Select Program:
            </label>
            <select 
              id="program" 
              name="program" 
              className={styles.inputField} 
              onChange={handleInputChange}
              >
                <option value="">Select Program</option>
                <option value="information_technology">Information Technology</option>
                <option value="computer_science">Computer Science</option>
            </select>

            <label htmlFor="year_level">
                Select Year Level:
            </label>
            <select id="year_level" name="year_level" className={styles.inputField} onChange={handleInputChange}>
                <option value="">Select Here</option>
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
            </select>

            <label htmlFor="year_level">
                Select Semester:
            </label>
            <select id="semester" name="semester" className={styles.inputField} onChange={handleInputChange}>
                <option value="">Select Here</option>
                <option value="first_semester">First Semester</option>
                <option value="second_semester">Second Semester</option>
            </select>
            

            Units <small>(Lecture)</small>:
            <input
              type="number"
              min='0'
              name="units_lecture"
              onChange={handleInputChange}
              placeholder="e.g. 3"
              className={styles.inputField}
              required
            />

            Units <small>(Laboratory)</small>:
            <input
              type="number"
              min='0'
              name="units_laboratory"
              onChange={handleInputChange}
              placeholder="e.g. 1"
              className={styles.inputField}
              required
            />


            <button
              className={styles.submitButton}
              onClick={handleCreateCourse}
            >
              {createCourseLoading ? "Loading..." : "Create"}
            </button>
          </div>
        </div>
      )}

      {isAssigned && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <IoClose
              className={styles.modalClose}
              onClick={() => setAssigned(false)}
            />
            <h1 className={styles.header}>Assign Courses to Faculty Member</h1>
            <label htmlFor="selected-courses">
              Courses to be assigned:
              <input
                id="selected-courses"
                className={styles.inputField}
                value={selectedCourses
                  .map((course) => course.course_code)
                  .join(", ")} 
                onChange={handleInputChange}
                name="course"
                readOnly
              />
            </label>
            <MultiSelect
              options={!fetchFacultyMembersLoading && facultyMembers.map(faculty=>({
                ...faculty,
                faculty_name: `${faculty.lastname.toUpperCase()}, ${faculty.firstname.toUpperCase()}`
              }))}
              selectedValues={multipleFaculty}
              onSelect={(selectedList) => {
                setMultipleFaculty(selectedList);
              }}
              onRemove={(selectedList) => {
                setMultipleFaculty(selectedList);
              }}
              displayValue="faculty_name"
              className={styles.multiSelect}
            />
            <button
              className={styles.submitButton}
              onClick={handleCreateTeachingLoad}
            >
              {createTeachingLoadLoading ? 'Loading...' : 'Assign'}
            </button>
          </div>
        </div>
      )}

      {isEditCourses &&
          <div className={styles.modal}>
          <div className={styles.modalContent}>
            <IoClose
              className={styles.modalClose}
              onClick={() => setisEditCourses(false)}
            />
            <h1 className={styles.header}>Edit Selected Course</h1>

            Course Code:
            <input
              type="text"
              name="course_code"
              value={editCourseContainer.course_code}
              onChange={handleUpdateInputChange}
              placeholder="e.g. CCS101"
              className={styles.inputField}
              required
            />

            Course Description:
            <input
              type="text"
              name="course_description"
              value={editCourseContainer.course_description}
              onChange={handleUpdateInputChange}
              placeholder="e.g. Computer Programming 1"
              className={styles.inputField}
              required
            />

            <br/> <br/> <br/>

            <label htmlFor="year_level">
                Select Year Level:
            </label>
            <select 
              id="year_level" 
              name="year_level" 
              className={styles.inputField} 
              onChange={handleUpdateInputChange}
              value={editCourseContainer.year_level}
              >
                <option value="">Select Here</option>
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
            </select>

            <label htmlFor="year_level">
                Select Semester:
            </label>
            <select 
              id="semester" 
              name="semester" 
              className={styles.inputField} 
              onChange={handleUpdateInputChange}
              value={editCourseContainer.semester}
              >
                <option value="">Select Here</option>
                <option value="first_semester">First Semester</option>
                <option value="second_semester">Second Semester</option>
            </select>


            <label htmlFor="program">
                Select Program:
            </label>
            <select 
              id="program" 
              name="program" 
              className={styles.inputField} 
              onChange={handleUpdateInputChange}
              value={editCourseContainer.program}
              >
                <option value="">Select Program</option>
                <option value="information_technology">Information Technology</option>
                <option value="computer_science">Computer Science</option>
            </select>

            Units <small>(Lecture)</small>:
            <input
              type="number"
              min='0'
              name="units_lecture"
              value={editCourseContainer.units_lecture}
              onChange={handleUpdateInputChange}
              placeholder="e.g. 3"
              className={styles.inputField}
              required
            />

            Units <small>(Laboratory)</small>:
            <input
              type="number"
              min='0'
              name="units_laboratory"
              value={editCourseContainer.units_laboratory}
              onChange={handleUpdateInputChange}
              placeholder="e.g. 1"
              className={styles.inputField}
              required
            />
            
            <button
              className={styles.submitButton}
              onClick={handleUpdateCourse}
            >
              {createCourseLoading ? "Loading..." : "Save"}
            </button>
          </div>
        </div>
      }
    </div>
  );
};

export default Managecourse;
