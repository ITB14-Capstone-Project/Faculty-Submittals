import React, { useState, useEffect, useContext } from "react";
import styles from "../styles/SetDocuments.module.css";
import mayCSS from "../styles/ManageAcademicYear.module.css";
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

const Managecourse = () => {
  const { formatDate } = useFormatDate();
  const [isAddLoad, setAddLoad] = useState(false);
  const [isAssigned, setAssigned] = useState(false);
  const [multipleFaculty, setMultipleFaculty] = useState([]);
  const [teachingLoad, setTeachingLoad] = useState({
    course_code: "",
    course_description: "",
    searchTerm: "",
    course: "",
  });

  const { visibleRecords, handleToggleRecords, showAllRecords } = useToggleRecords();
  const { createCourse, createCourseLoading, createCourseError } = useCreateCourse();
  const { courses, fetchCoursesLoading, fetchCoursesError, refetchCourses } = useFetchCourses();
  const { createTeachingLoad, createTeachingLoadLoading, createTeachingLoadError , createTeachingLoadSuccess} = useCreateTeachingLoad();
  const { facultyMembers, fetchFacultyMembersLoading, fetchFacultyMembersError } = useFetchFacultyMembers();
  const { role, id } = useContext(AuthContext);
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
      setFilteredRecords(filtered);
    }
  }, [teachingLoad.searchTerm, courses.data]);

  const handleCreateCourse = async () => {
    const data = {
      user_id: id,
      course_code: teachingLoad.course_code,
      course_description: teachingLoad.course_description,
      created_by: role,
      created_date: formattedDate,
    };

    const createdCourse = await createCourse(data);

    if (createdCourse) {
      alert("New course has been created successfully.");
      setAddLoad(false);
      await refetchCourses();
    }

    setTeachingLoad({
      course_code: "",
      course_description: "",
      searchTerm: "",
      course: "",
    });
  };

  const handleCreateTeachingLoad = async (facultyId) => {
    try {
      // Collect promises for all teaching loads creation
      const promises = selectedCourses.map(async (course) => {
        return Promise.all(
          multipleFaculty.map(async (faculty) => {
            const data = {
              user_id: Number(facultyId),
              email: faculty.email,
              course: course.course_code,
              course_description: course.course_description,
              assigned_by: course.created_by,
              assigned_date: formattedDate,
            };
  
            // Call createTeachingLoad and return the result
            return await createTeachingLoad(data);
          })
        );
      });
  
      // Await all promises
      await Promise.all(promises);
  
      setSelectedCourses([]);
      setSelectedIds([]);
      setAssigned(false); // Close modal or reset the state after success
    } catch (error) {
      console.error("Error creating teaching loads: ", error);
      alert("There was an error creating the teaching load.");
    }
  };
  
  /* real-time api response, if failed or if success*/
  useEffect(() => {
    if (createTeachingLoadSuccess || createTeachingLoadError) {
      alert(createTeachingLoadSuccess || createTeachingLoadError)
    }
  }, [createTeachingLoadSuccess, createTeachingLoadError]);

  if (fetchCoursesLoading) return <UseLoading />;

  return (
    <div className={styles["main-content"]}>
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

        <button onClick={handleAddLoad}>
          <FaPlus id={styles["plus-icon"]} />
          Add New Course
        </button>
      </div>

      <table id={styles["tabular-design"]}>
        <thead>
          <tr>
            <th>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <span>{`Select ${selectedIds.length === 0 ? "" : `(${selectedIds.length})`}`}</span>
                <input
                  type="checkbox"
                  checked={selectedIds.length === filteredRecords.length && filteredRecords.length > 0}
                  onChange={(e) => {
                    const isChecked = e.target.checked;
                    const allIds = filteredRecords.map(course => course.id);
                    setSelectedIds(isChecked ? allIds : []);
                  }}
                  style={{marginLeft: '10px' }} 
                />
              </div>
            </th>
            <th>Id</th>
            <th>Course Code</th>
            <th>Course Description</th>
            <th>Created Date</th>
            <th>Created By</th>
          </tr>
        </thead>
        <tbody>
          {filteredRecords.length > 0 ? (
            filteredRecords.slice(0, visibleRecords).map((course, index) => (
              <tr key={index}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(course.id)}
                    onChange={(e) => handleCheckboxChange(e, course.id)}
                  />
                </td>
                <td>{course.id}</td>
                <td>{course.course_code}</td>
                <td>{course.course_description}</td>
                <td>{formatDate(course.created_date)}</td>
                <td>{course.created_by}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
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
          {showAllRecords ? "See Less" : `See More (${filteredRecords.length - 10})`}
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
            <input
              type="text"
              name="course_code"
              value={teachingLoad.course_code}
              onChange={handleInputChange}
              placeholder="Enter the Course Code"
              className={styles.inputField}
              required
            />
            <input
              type="text"
              name="course_description"
              value={teachingLoad.course_description}
              onChange={handleInputChange}
              placeholder="Enter the Course Description"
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
                  .join(", ")} // Dynamically display selected course codes
                onChange={handleInputChange}
                name="course"
                readOnly
              />
            </label>
            <MultiSelect
              options={!fetchFacultyMembersLoading && facultyMembers}
              selectedValues={multipleFaculty}
              onSelect={(selectedList) => {
                setMultipleFaculty(selectedList);
              }}
              onRemove={(selectedList) => {
                setMultipleFaculty(selectedList);
              }}
              displayValue="email"
              className={styles.multiSelect}
            />
            <button
              className={styles.submitButton}
              onClick={() => {
                const selectedIds = multipleFaculty.map(faculty => {
                  const member = facultyMembers.find(member => member.email === faculty.email);
                  return member ? member.id : null;
                }).filter(id => id !== null);

                handleCreateTeachingLoad(selectedIds);
              }}
            >
              {createTeachingLoadLoading ? 'Loading...' : 'Assign'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Managecourse;
