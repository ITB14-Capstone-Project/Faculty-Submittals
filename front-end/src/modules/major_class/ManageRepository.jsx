import React, { useEffect, useState } from "react";
import styles from "../styles/SubmittedRequirements.module.css";
import SetDocumentsCSS from "../styles/SetDocuments.module.css";
import ManageRepositoryCSS from "../styles/ManageRepository.module.css";
import ManageAcademicYear from "../styles/ManageAcademicYear.module.css";
import { useSearchBar } from "../hooks/useSearchBar";
import UseLoading from "../hooks/useLoading";
import NoRecordsFound from "../hooks/useNoRecordsFound";
import { useFetchSetDocuments } from '../hooks/set-documents/useFetchSetDocuments';
import { useFormatDate } from '../hooks/useFormatDate';
import { useFetchFacultyMembers } from "../hooks/users/useFetchFacultyMembers";
import { useFetchCourses } from "../hooks/courses/useFetchCourses";
import { FaFolderOpen } from 'react-icons/fa';

const ManageRepository = () => {
  const { getFilteredData } = useSearchBar();
  const { facultyMembers, fetchFacultyMembersLoading } = useFetchFacultyMembers();
  const { courses, fetchCoursesLoading } = useFetchCourses();
  const { setDocuments, documentsLoading } = useFetchSetDocuments();
  const { formatDate } = useFormatDate();

  const [selectedDepartment, setselectedDepartment] = useState("");
  const [selectedYearLevel, setselectedYearLevel] = useState("");
  const [selectedSemester, setselectedSemester] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [visibleRecords, setVisibleRecords] = useState(10);
  const [showAllRecords, setShowAllRecords] = useState(false);
  const [repoDocuments, setRepoDocuments] = useState([]);
  const [coursesData, setCoursesData] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalDocument, setModalDocument] = useState(null);

  useEffect(() => {
    if (facultyMembers && setDocuments && courses && setDocuments && Array.isArray(courses.data)) {
      const formattedDocuments = setDocuments.flatMap(item =>
        item.submittals
          .filter(submittal => submittal.status === "approved")
          .map(submittal => ({
            id: item.id,
            user_id: item.teaching_load.user_id,
            handledBy: facultyMembers.filter(val => item.submittals.some(submittalsId => submittalsId.user_id === val.id))
              .map(data => `${data.firstname}, ${data.lastname}`),
            documentName: submittal.document_name.split('.').slice(0, -1).join('.'),
            assignedBy: item.assigned_by,
            submittedDate: submittal.submitted_date,
            approvedDate: submittal.approved_date,
            term: "--",
            academicYear: "--",
            documentPath: submittal.document_path,
            courseCode: item.teaching_load.course,
            department: item.teaching_load.department, // Added department
            year_level: item.teaching_load.year_level,  // Added year level
            semester: item.teaching_load.semester      // Added semester
          }))
      );
      setRepoDocuments(formattedDocuments);
      setFilteredData(formattedDocuments); 
      setCoursesData(courses.data);
    }
  }, [setDocuments, courses, facultyMembers]);

  useEffect(() => {
    let filteredDocs = repoDocuments;

    if (selectedDepartment) {
      filteredDocs = filteredDocs.filter(doc => doc.department === selectedDepartment);
    }
    if (selectedYearLevel) {
      filteredDocs = filteredDocs.filter(doc => doc.year_level === selectedYearLevel);
    }
    if (selectedSemester) {
      filteredDocs = filteredDocs.filter(doc => doc.semester === selectedSemester);
    }

    const filtered = getFilteredData(searchTerm, filteredDocs);
    setFilteredData(filtered);
  }, [searchTerm, repoDocuments, selectedDepartment, selectedYearLevel, selectedSemester, selectedCourse]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCourseSelection = (courseCode) => {
    setSelectedCourse(courseCode);
    const filteredDocs = repoDocuments.filter(doc => doc.courseCode === courseCode);
    setFilteredData(filteredDocs);  
    setSelectedDocument(null);
  };

  const handleBackToCourses = () => {
    setSelectedCourse(null);
    setSelectedDocument(null);
    setFilteredData(coursesData);  
  };

  const handleToggleRecords = () => {
    setVisibleRecords(showAllRecords ? 10 : filteredData.length);
    setShowAllRecords(!showAllRecords);
  };

  const openModal = (document) => {
    setModalDocument(document);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalDocument(null);
  };

  if (documentsLoading || fetchFacultyMembersLoading || fetchCoursesLoading) {
    return <UseLoading />;
  }

  return (
    <div className={ManageAcademicYear.container}>
      <div className={styles.searchHeader}>
        <h2>{!selectedDocument ? (selectedCourse ? `Documents for ${selectedCourse}` : "Repositories") : `Document Details for ${selectedDocument}`}</h2>
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>

      {!selectedCourse && !selectedDocument ? (
        <>
          {/* <div className={SetDocumentsCSS["align-dropdown"]}>
            <div className={SetDocumentsCSS["dropdown-department-2"]}>
              <label htmlFor="department">Select Department:</label>
              <select id="department" onChange={(e) => setselectedDepartment(e.target.value)}>
                <option value="">Select Here</option>
                <option value="information_technology">Information Technology</option>
                <option value="computer_science">Computer Science</option>
              </select>
            </div>

            <div className={SetDocumentsCSS["dropdown-department-2"]}>
              <label htmlFor="year_level">Select Year Level:</label>
              <select id="year_level" onChange={(e) => setselectedYearLevel(e.target.value)}>
                <option value="">Select Here</option>
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
              </select>
            </div>

            <div className={SetDocumentsCSS["dropdown-department-2"]}>
              <label htmlFor="semester">Select Semester:</label>
              <select id="semester" onChange={(e) => setselectedSemester(e.target.value)}>
                <option value="">Select Here</option>
                <option value="first_semester">First Semester</option>
                <option value="second_semester">Second Semester</option>
              </select>
            </div>
          </div> */}

          <div className={styles.container}>  
            {filteredData.length > 0 ? (
              filteredData.map((course, index) => (
                <div key={index} className={styles.card}>
                  <h3 className={styles.name}>{course.courseCode}</h3>
                  <p className={styles.description}>
                    <span>{course.courseDescription}</span>
                  </p>
                  <button
                    className={styles.detailsButton}
                    onClick={() => handleCourseSelection(course.courseCode)}
                  >
                    View Documents
                  </button>
                </div>
              ))
            ) : (
              <NoRecordsFound />
            )}
          </div>
        </>
      ) : !selectedDocument ? (
        <>
          <button
            onClick={handleBackToCourses}
            className={`${ManageAcademicYear.back} ${ManageAcademicYear.button}`}
          >
            Back to Courses
          </button>

          {filteredData.length > 0 ? (
            filteredData.map((document, index) => (
              <section key={index}>
                <div className={styles.container}>
                  <div className={styles.card} style={{ maxWidth: '300px' }}>
                    <h3 className={styles.name}>"<i>{document.documentName.toUpperCase()}</i>"</h3>
                    <p className={styles.description}>
                      <span>{document.user_id}</span>
                    </p>
                    <p className={styles.description}>
                      <span style={{ textTransform: "capitalize" }}>
                        {document.handledBy}
                      </span>
                    </p>
                    <div className={ManageRepositoryCSS["folder-button"]}>
                      <FaFolderOpen className={ManageRepositoryCSS["folder-icon"]}  onClick={() => openModal(document)} />
                    </div>
                  </div>
                </div>
              </section>
            ))
          ) : (
            <NoRecordsFound />
          )}
        </>
      ) : (
        <div className={styles.container}>
          {filteredData.slice(0, visibleRecords).map((document, index) => (
            <div key={index} className={styles.card}>
              <h3 className={styles.name}>{document.documentName.toUpperCase()}</h3>
              <p className={styles.description}>
                <b>Date Created: </b>
                <span>{formatDate(document.submittedDate)}</span>
              </p>
              <p className={styles.description}>
                <b>Created By: </b>
                <span style={{ textTransform: "capitalize" }}>
                  {document.assignedBy}
                </span>
              </p>
              <button
                className={styles.detailsButton}
                onClick={() => openModal(document)}
              >
                View Document Records
              </button>
            </div>
          ))}
          {filteredData.length > visibleRecords && (
            <button
              onClick={handleToggleRecords}
              className={`${ManageAcademicYear.seeMoreButton} ${ManageAcademicYear.button}`}
            >
              {showAllRecords ? "See Less" : `See More (${filteredData.length - visibleRecords})`}
            </button>
          )}
        </div>
      )}

      {modalOpen && modalDocument && (
        <div className={ManageRepositoryCSS["modal-overlay"]}>
          <div className={ManageRepositoryCSS["modal-content"]}>
            <span onClick={closeModal} className={ManageRepositoryCSS["modal-close-btn"]}>&times;</span>
            <div className={ManageRepositoryCSS["modal-header"]}>
              <FaFolderOpen className={ManageRepositoryCSS["icon"]} />
              <h3 className={ManageRepositoryCSS["title"]}>{modalDocument.documentName}</h3>
            </div>

            <p><b>Assigned By:</b> {modalDocument.assignedBy}</p>
            <p><b>Submitted Date:</b> {formatDate(modalDocument.submittedDate)}</p>
            <p><b>Approved Date:</b> {modalDocument.approvedDate ? formatDate(modalDocument.approvedDate) : 'N/A'}</p>
            <p><b>Handled By:</b> {modalDocument.handledBy.join(", ")}</p>

            <div className={ManageRepositoryCSS["modal-buttons-container"]}>
              <a
                href={`${import.meta.env.VITE_APP_BACKEND_URL}/storage/${modalDocument.documentPath}`}
                target="_blank"
                rel="noopener noreferrer"
                className={ManageRepositoryCSS["modal-button"]}
              >
                Preview File
              </a>
              <a
                href={`${import.meta.env.VITE_APP_BACKEND_URL}/storage/${modalDocument.documentPath}`}
                download
                className={ManageRepositoryCSS["modal-button"]}
              >
                Download
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageRepository;
