import React, { useState, useEffect, useContext } from "react";
import ManageUserCSS from "../styles/ManageUser.module.css";
import styles from "../styles/ManageAcademicYear.module.css";
import styles_Submitted_Requirements from "../styles/SubmittedRequirements.module.css";
import { useSearchBar } from "../hooks/useSearchBar";
import UseLoading from "../hooks/useLoading";
import useToggleRecords from "../hooks/useToggleRecords";
import { useFetchSetDocuments } from "../hooks/set-documents/useFetchSetDocuments";
import { useFormatDate } from "../hooks/useFormatDate";
import { useFetchFacultyMembers } from "../hooks/users/useFetchFacultyMembers";
import { useCreateAcademicYear } from "../hooks/academic-year/useCreateAcademicYear";
import { AuthContext } from '../major_class/Admin_UI';

import { useFetchAcademicYear } from "../hooks/academic-year/useFetchAcademicYear";
import { ToastContainer } from "react-toastify";
import { useToastMessage } from "../hooks/useToastMessage";

import { useConfirmation } from "../hooks/useConfirmation"
import { useChangeAcademicYear } from "../hooks/academic-year/useChangeAcademicYear";

const ManageAcademicTracker = () => {

  const { showPromptAcademicYear } = useConfirmation()
  const { notify } = useToastMessage();
  const { id } = useContext(AuthContext) || {};

  const { facultyMembers } = useFetchFacultyMembers();
  const { setDocuments, documentsLoading } = useFetchSetDocuments();
  const { createAcademicYear, createAcademicYearError, createAcademicYearSuccess } = useCreateAcademicYear(); 
  const { changeAcademicYear, changeAcademicYearError, changeAcademicYearSuccess }= useChangeAcademicYear()
  const { academicYear, refetchAcademicYear } = useFetchAcademicYear(); 

  const { formatDate } = useFormatDate();
  const [academicYears, setAcademicYears] = useState([
    {
      id: '',
      startYear:'', 
      endYear: '',
      semester: ''
    }]);
  
  const [selectedYearSemester, setSelectedYearSemester] = useState("");
  const [YearSemestertoChange, setYearSemestertoChange] = useState("");
  const [newStartYear, setNewStartYear] = useState("");
  const [newEndYear, setNewEndYear] = useState("");
  const [newSemesters, setNewSemesters] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [firstTableDataAdmin, setFirstTableDataAdmin] = useState([]);
  const [secondTableDataAdmin, setSecondTableDataAdmin] = useState([]);
  
  const { getFilteredData } = useSearchBar();
  const { visibleRecords, handleToggleRecords, showAllRecords } = useToggleRecords();

  const [isAddAcademicYear, setisAddAcademicYear] = useState(false)
  const [isChangeAcademicYear, setisChangeAcademicYear] = useState(false)
  const [showSecondTable, setShowSecondTable] = useState(false);
  const [selectedDocumentId, setSelectedDocumentId] = useState(null);

  useEffect(() => {
    if (setDocuments?.length > 0) {
      const formattedDocuments = setDocuments.flatMap((item) =>
        item.submittals
          .filter((submittal) => submittal.status === "approved")
          .map((submittal) => ({
            id: item.id,
            handledBy: facultyMembers
              .filter((val) =>
                item.submittals.some(
                  (submittalsId) => submittalsId.user_id === val.id
                )
              )
              .map((data) => `${data.firstname}, ${data.lastname}`),
            course: item.course,
            assignedBy: item.assigned_by,
            completedOn: submittal.submitted_date,
            term: "--",
            semester: item.semester || "Unknown Semester", 
            documentName: submittal.document_name,
            submittedDate: submittal.submitted_date,
            documentPath: submittal.document_path,
            approvedDate: submittal.approved_date,
            approvedBy: submittal.approved_by,
          }))
      );
      setFirstTableDataAdmin(formattedDocuments);
    }

    if (academicYear.length > 0) {
      setAcademicYears(academicYear.map(ay => ({
        id: ay.id,
        startYear: ay.start_year,
        endYear: ay.end_year,
        semester: ay.semester
      })));
    }
  }, [setDocuments, facultyMembers, academicYear]);

  
  useEffect(()=>{
    if(createAcademicYearSuccess){
      setisAddAcademicYear(false)

      setNewStartYear("");
      setNewEndYear("");
      setNewSemesters([])

      notify('success', createAcademicYearSuccess);

      refetchAcademicYear()

    } else if(createAcademicYearError){
      notify('error', createAcademicYearError);
    } else if(changeAcademicYearError){
      notify('error', createAcademicYearError);
    } else if(changeAcademicYearSuccess){
      notify('success', changeAcademicYearSuccess);
      refetchAcademicYear()
    }
  },[createAcademicYearSuccess, createAcademicYearError, changeAcademicYearError, changeAcademicYearSuccess])

  const handleSearchAndFilter = () => {
    const [startYear, endYear] = selectedYearSemester.split(" - ")[0].split("-").map(Number);
    const selectedSemester = selectedYearSemester.split(" - ")[1];
    const activeData = showSecondTable
      ? secondTableDataAdmin
      : firstTableDataAdmin.filter((record) => {
          const completedDate = new Date(record.completedOn);
          const semesterMatches =
            selectedSemester === "All" || record.semester === selectedSemester;

          return (
            completedDate.getFullYear() >= startYear &&
            completedDate.getFullYear() <= endYear &&
            semesterMatches
          );
        });

    return getFilteredData(searchTerm, activeData);
  };

  const filteredRecords = handleSearchAndFilter();

  const handleViewDocuments = (id) => {
    setSelectedDocumentId(id);
    setShowSecondTable(true);
  };

  const handleBack = () => {
    setShowSecondTable(false);
    setSelectedDocumentId(null);
  };

  const handleYearSemesterChange = (event) => {
    setSelectedYearSemester(event.target.value);
  };

  const handleaChangingYearSemesterChange = (event) => {
    setYearSemestertoChange(event.target.value);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const addNewAcademicYear = async () => {

          await createAcademicYear({
            user_id: id,
            start_year: newStartYear,
            end_year: newEndYear,
            semester: newSemesters, 
          })
  };

  const handlechangeAcademicYear = async (id) => {
       
    const confirmDialog = await showPromptAcademicYear()
  
    if(confirmDialog){
      await changeAcademicYear(id)
    }
};


  if (documentsLoading) return <UseLoading />;

  return (
    <div className={styles["main-content"]}>
      <div className={styles.container}>
        <h1 className={styles.title}>Manage Academic Tracker</h1>

      <div className={ManageUserCSS['align']} style={{ gap: '10px', justifyContent:'space-between' }}>
          <button onClick={()=>setisAddAcademicYear(true)} className={`${styles.button} ${styles.addButton}`}>
              Add New Academic Year
          </button>

          <button onClick={()=>setisChangeAcademicYear(true)} className={`${styles.button} ${styles.changeButton}`}>
              Change Academic Year
          </button>
      </div>  
      
        {/* Search Bar */}
        <label htmlFor="filterResult" className={styles.searchLabel}>
          Filter Results
        </label>
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={handleSearchChange}
          className={styles.searchInput}
          id="filterResult"
        />


      <label htmlFor="year-semester" className={styles.dropdownLabel}>
                Select Year & Semester
              </label>
              <select
                id="year-semester"
                value={selectedYearSemester}
                onChange={handleYearSemesterChange}
                className={styles.dropdown}
              >
                <option value=''>Select Here...</option>
                {academicYears.map((data, index) =>
                    <option key={index} value={`${data.startYear}-${data.endYear} - ${data.semester === 'first_semester' ? 'First Semester' : data.semester === 'second_semester' && 'Second Semester' }`}>
                      {data.startYear}-{data.endYear} - {data.semester === 'first_semester' ? 'First Semester' : data.semester === 'second_semester' && 'Second Semester' }
                    </option>
                )}

              </select>

        {/* Table */}
        <div className={styles.recordList}>
          <h2>Records for {selectedYearSemester.split(" - ")[0]}</h2>
          <table className={styles_Submitted_Requirements.table}>
            <thead>
              <tr>
                <th>#</th>
                {!showSecondTable ? (
                  <>
                    <th>Courses</th>
                    <th>Handled By</th>
                    <th>Assigned By</th>
                    <th>Completed on...</th>
                    <th>Term</th>
                    <th>Semester</th>
                  </>
                ) : (
                  <>
                    <th>Document Name</th>
                    <th>Submitted Date</th>
                    <th>Approved Date</th>
                    <th>Approved By</th>
                  </>
                )}
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.length > 0 ? (
                filteredRecords.slice(0, visibleRecords).map((record) => (
                  <tr key={record.id}>
                    <td>{record.id}</td>
                    {!showSecondTable ? (
                      <>
                        <td>{record.course}</td>
                        <td>{record.handledBy}</td>
                        <td>{record.assignedBy}</td>
                        <td>{formatDate(record.completedOn)}</td>
                        <td>{record.term}</td>
                        <td>{record.semester}</td>
                      </>
                    ) : (
                      <>
                        <td>{record.documentName}</td>
                        <td>{formatDate(record.submittedDate)}</td>
                        <td>{formatDate(record.approvedDate)}</td>
                        <td>{record.approvedBy}</td>
                      </>
                    )}
                    <td>
                      {!showSecondTable ? (
                        <button
                          className={`${styles["view-documents"]} ${styles.button}`}
                          onClick={() => handleViewDocuments(record.id)}
                        >
                          View Details
                        </button>
                      ) : (
                        <a
                          className={`${styles["view-documents"]} ${styles.button}`}
                          href={`http://127.0.0.1:8000/storage/${record.documentPath}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Preview File
                        </a>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={showSecondTable ? 6 : 8}
                    style={{ textAlign: "center" }}
                  >
                    No records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {showSecondTable && (
            <button
              onClick={handleBack}
              className={`${styles.button} ${styles.back}`}
            >
              Back
            </button>
          )}

          {filteredRecords.length > 10 && (
            <button
              onClick={() => handleToggleRecords(filteredRecords.length)}
              className={`${styles.seeMoreButton} ${styles.button}`}
            >
              {showAllRecords
                ? `See Less`
                : `See More (${filteredRecords.length - 10})`}
            </button>
          )}
        </div>

        {isAddAcademicYear && (

          <div className={ManageUserCSS['modal']}>
              <div className={ManageUserCSS['modalContent']}>
              <span 
                className={ManageUserCSS['close']} 
                style={{marginTop: '-10px'}}
                onClick={()=>setisAddAcademicYear(false)}
              >
                &times;
              </span>

              <h2 className={styles.dropdownLabel}>Add New Academic Year</h2>
                <br/>
                <label htmlFor="newStartYear" className={styles.dropdownLabel}>
                  New Start Year
                </label>
                <input
                  type="number"
                  id="newStartYear"
                  value={newStartYear}
                  onChange={(e) => setNewStartYear(e.target.value)}
                  className={styles.dropdown}
                  placeholder="Enter start year (e.g., 2024)"
                />

                <label htmlFor="newEndYear" className={styles.dropdownLabel}>
                  New End Year
                </label>
                <input
                  type="number"
                  id="newEndYear"
                  value={newEndYear}
                  onChange={(e) => setNewEndYear(e.target.value)}
                  className={styles.dropdown}
                  placeholder="Enter end year (e.g., 2025)"
                />

                <button onClick={addNewAcademicYear} className={`${styles.button} ${styles.addButton}`}>
                  Add 
                </button>
            </div>
          </div>
        )}


      {isChangeAcademicYear && (
        <div className={ManageUserCSS['modal']}>
          <div className={ManageUserCSS['modalContent']}>
            <span 
              className={ManageUserCSS['close']} 
              style={{ marginTop: '-10px' }}
              onClick={() => setisChangeAcademicYear(false)}
            >
              &times;
            </span>

            <h2 className={styles.dropdownLabel}>Change a new Academic Year</h2>
            <br />
            <label htmlFor="year-semester" className={styles.dropdownLabel}>
              Select Year & Semester
            </label>

            <select
              id="year-semester"
              value={YearSemestertoChange}
              onChange={handleaChangingYearSemesterChange}
              className={styles.dropdown}
            >
              <option value=''>Select Here...</option>
              
              {academicYears.map((data) => (
                <option
                  key={data.id} 
                  value={data.id}
                >
                  {data.startYear}-{data.endYear} - {data.semester === 'first_semester' ? 'First Semester' : data.semester === 'second_semester' && 'Second Semester'}
                </option>
              ))}
            </select>

            <button 
              onClick={() => handlechangeAcademicYear(YearSemestertoChange)} 
              className={`${styles.button} ${styles.addButton}`}
            >
              Change 
            </button>
          </div>
        </div>
      )}

      </div>

      <ToastContainer />
    </div>
  );
};

export default ManageAcademicTracker;
