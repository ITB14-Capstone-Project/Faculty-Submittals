import React, { useState, useEffect } from "react";
import ManageUserCSS from "../styles/ManageUser.module.css";
import styles from "../styles/ManageAcademicYear.module.css";
import styles_Submitted_Requirements from "../styles/SubmittedRequirements.module.css";
import { useSearchBar } from "../hooks/useSearchBar";
import UseLoading from "../hooks/useLoading";
import useToggleRecords from "../hooks/useToggleRecords";

import { useFetchSetDocuments } from "../hooks/set-documents/useFetchSetDocuments";
import { useFormatDate } from "../hooks/useFormatDate";
import { useFetchFacultyMembers } from "../hooks/users/useFetchFacultyMembers";

import { useFetchAcademicYear } from "../hooks/academic-year/useFetchAcademicYear";

const ManageAcademicTracker = () => {
  const { facultyMembers } = useFetchFacultyMembers();
  const { setDocuments, documentsLoading } = useFetchSetDocuments();
  const { academicYear } = useFetchAcademicYear();
  const { formatDate } = useFormatDate();

  const [searchTerm, setSearchTerm] = useState("");
  const [TableDataAdmin, setFirstTableDataAdmin] = useState([]);

  const [selectedYearSemester, setSelectedYearSemester] = useState("");
  const [academicYears, setAcademicYears] = useState([]);

  const { getFilteredData } = useSearchBar();
  const { visibleRecords, handleToggleRecords, showAllRecords } = useToggleRecords();

  const [showSecondTable, setShowSecondTable] = useState(false);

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
            term: `${item.start_year}-${item.end_year}`,
            semester: item.semester === 'first_semester' ? 'First Semester' : 
                      item.semester === 'second_semester' && 'Second Semester' || "Unknown Semester",
            documentName: submittal.document_name,
            submittedDate: submittal.submitted_date,
            documentPath: submittal.document_path,
            approvedDate: submittal.approved_date,
            approvedBy: submittal.approved_by,
          }))
      );
      setFirstTableDataAdmin(formattedDocuments);
    }

    if (academicYear) {
      setAcademicYears(
        academicYear.map((ay) => ({
          id: ay.id,
          startYear: ay.start_year,
          endYear: ay.end_year,
          semester: ay.semester,
        }))
      );
    }
  }, [setDocuments, facultyMembers, academicYear]);

  const handleSearchAndFilter = () => {
    if (!selectedYearSemester) return getFilteredData(searchTerm, TableDataAdmin);

    const [years, semesterLabel] = selectedYearSemester.split(" ");
    const [startYear, endYear] = years.split("-").map(Number);

    const activeData = TableDataAdmin.filter((record) => {
          const completedDate = new Date(record.completedOn);
          const semesterMatches =
            semesterLabel === "All" || record.semester.includes(semesterLabel);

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
    setShowSecondTable(true);
  };

  const handleBack = () => {
    setShowSecondTable(false);
  };

  const handleYearSemesterChange = (event) => {
    setSelectedYearSemester(event.target.value);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  if (documentsLoading) return <UseLoading />;

  return (
    <div className={styles["main-content"]}>
      <div className={styles.container}>
        <h1 className={styles.title}>Manage Academic Tracker</h1>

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
          <option value="" disabled>
            Select an option
          </option>
          {academicYears.map((data, index) => {
            const semesterLabel =
              data.semester === "first_semester"
                ? "First Semester"
                : data.semester === "second_semester"
                ? "Second Semester"
                : "";
            const concatenatedValue = `${data.startYear}-${data.endYear} ${semesterLabel}`;

            return (
              <option key={index} value={concatenatedValue}>
                {data.startYear}-{data.endYear} - {semesterLabel}
              </option>
            );
          })}
        </select>

        {/* Table */}
        <div className={styles.recordList}>
          <h2>Records for {selectedYearSemester}</h2>
          <table className={styles_Submitted_Requirements.table}>
            {/* Table Headers */}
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
            {/* Table Body */}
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
                          style={{ textDecoration: 'none' }}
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
      </div>
    </div>
  );
};

export default ManageAcademicTracker;
