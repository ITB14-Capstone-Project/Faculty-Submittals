import React, { useState, useEffect } from "react";
import styles from "../styles/ManageAcademicYear.module.css";
import styles_Submitted_Requirements from "../styles/SubmittedRequirements.module.css";
import { useSearchBar } from "../hooks/useSearchBar";
import UseLoading from "../hooks/useLoading";
import useToggleRecords from "../hooks/useToggleRecords";
import { useFetchSetDocuments } from "../hooks/set-documents/useFetchSetDocuments";
import { useFormatDate } from "../hooks/useFormatDate";
import { useFetchFacultyMembers } from "../hooks/users/useFetchFacultyMembers";

const ManageAcademicYear = () => {
  const { facultyMembers } = useFetchFacultyMembers();
  const { setDocuments, documentsLoading } = useFetchSetDocuments();
  const { formatDate } = useFormatDate();

  const [selectedYear, setSelectedYear] = useState("2022-2023");
  const years = ["2022-2023", "2023-2024"];

  const [selectedSemester, setSelectedSemester] = useState("All");
  const semesters = ["All", "1st Semester", "2nd Semester"];

  const [searchTerm, setSearchTerm] = useState("");
  const [firstTableDataAdmin, setFirstTableDataAdmin] = useState([]);
  const [secondTableDataAdmin, setSecondTableDataAdmin] = useState([]);
  const { getFilteredData } = useSearchBar();
  const { visibleRecords, handleToggleRecords, showAllRecords } = useToggleRecords();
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
            semester: item.semester || "Unknown Semester", // Ensure semester field is present
            documentName: submittal.document_name,
            submittedDate: submittal.submitted_date,
            documentPath: submittal.document_path,
            approvedDate: submittal.approved_date,
            approvedBy: submittal.approved_by,
          }))
      );
      setFirstTableDataAdmin(formattedDocuments);
    }
  }, [setDocuments]);

  useEffect(() => {
    if (showSecondTable && selectedDocumentId) {
      const selectedDocument = firstTableDataAdmin.find(
        (doc) => doc.id === selectedDocumentId
      );
      setSecondTableDataAdmin(selectedDocument ? [selectedDocument] : []);
    } else {
      setSecondTableDataAdmin([]);
    }
  }, [showSecondTable, selectedDocumentId, firstTableDataAdmin]);

  const handleSearchAndFilter = () => {
    const [startYear, endYear] = selectedYear.split("-").map(Number);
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

  const handleYearChange = (event) => {
    setSelectedYear(event.target.value);
  };

  const handleSemesterChange = (event) => {
    setSelectedSemester(event.target.value);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  if (documentsLoading) return <UseLoading />;

  return (
    <div className={styles["main-content"]}>
      <div className={styles.container}>
        <h1 className={styles.title}>Manage Academic Year</h1>

        <label htmlFor="label-year" className={styles.dropdownLabel}>
          Select School Year
        </label>
        <select
          id="label-year"
          value={selectedYear}
          onChange={handleYearChange}
          className={styles.dropdown}
        >
          {years.map((year, index) => (
            <option key={index} value={year}>
              {year}
            </option>
          ))}
        </select>

        <label htmlFor="label-sem" className={styles.dropdownLabel}>
          Select Semester
        </label>
        <select
          id="label-sem"
          value={selectedSemester}
          onChange={handleSemesterChange}
          className={styles.dropdown}
        >
          {semesters.map((semester, index) => (
            <option key={index} value={semester}>
              {semester}
            </option>
          ))}
        </select>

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

        <div className={styles.recordList}>
          <h2>Records for {selectedYear}</h2>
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
                    colSpan={showSecondTable ? 6 : 7}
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
                ? "See Less"
                : `See More (${filteredRecords.length - 10})`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageAcademicYear;
