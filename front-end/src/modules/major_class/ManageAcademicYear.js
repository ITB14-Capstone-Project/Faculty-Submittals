import React, { useState, useEffect } from "react";
import styles from "../styles/ManageAcademicYear.module.css";
import { useSearchBar } from "../hooks/useSearchBar";
import useToggleRecords from "../hooks/useToggleRecords";

const ManageAcademicYear = () => {
  const [selectedYear, setSelectedYear] = useState("2022-2023");
  const [newYear, setNewYear] = useState("");
  const [years, setYears] = useState(["2022-2023", "2023-2024"]);
  const [searchTerm, setSearchTerm] = useState("");
  const [firstTableDataAdmin, setFirstTableDataAdmin] = useState([
    {
      id: 1,
      course: "English 1",
      handledBy: "Lander Pelagio",
      assignedBy: "Lander Pelagio",
      completedOn: "2023-09-24",
      term: "Prelim-1st Semester",
    },
    {
      id: 2,
      course: "English 2",
      handledBy: "Lander Pelagio",
      assignedBy: "Lander Pelagio",
      completedOn: "2023-09-24",
      term: "Midterm-1st Semester",
    },
    {
      id: 3,
      course: "English 3",
      handledBy: "Lander Pelagio",
      assignedBy: "Lander Pelagio",
      completedOn: "2023-09-24",
      term: "Prelim-1st Semester",
    },
    {
      id: 4,
      course: "English 1",
      handledBy: "Lander Pelagio",
      assignedBy: "Lander Pelagio",
      completedOn: "2023-09-24",
      term: "Prelim-1st Semester",
    },
    {
      id: 5,
      course: "English 1",
      handledBy: "Lander Pelagio",
      assignedBy: "Lander Pelagio",
      completedOn: "2023-09-24",
      term: "Prelim-1st Semester",
    },
    {
      id: 6,
      course: "English 1",
      handledBy: "Lander Pelagio",
      assignedBy: "Lander Pelagio",
      completedOn: "2023-09-24",
      term: "Prelim-1st Semester",
    },
    {
      id: 7,
      course: "English 1",
      handledBy: "Lander Pelagio",
      assignedBy: "Lander Pelagio",
      completedOn: "2023-09-24",
      term: "Finals-1st Semester",
    },
    {
      id: 8,
      course: "English 1",
      handledBy: "Lander Pelagio",
      assignedBy: "Lander Pelagio",
      completedOn: "2023-09-24",
      term: "Prelim-1st Semester",
    },
    {
      id: 9,
      course: "English 1",
      handledBy: "Lander Pelagio",
      assignedBy: "Lander Pelagio",
      completedOn: "2023-09-24",
      term: "Prelim-1st Semester",
    },
    {
      id: 10,
      course: "English 1",
      handledBy: "Lander kineme",
      assignedBy: "Lander Pelagio",
      completedOn: "2023-09-24",
      term: "Prelim-1st Semester",
    },
    {
      id: 11,
      course: "English 4",
      handledBy: "Lander Pelagio",
      assignedBy: "Lander Pelagio",
      completedOn: "2023-09-24",
      term: "Prelim-1st Semester",
    },
    {
      id: 12,
      course: "English 5",
      handledBy: "Lander Pelagio",
      assignedBy: "Lander Pelagio",
      completedOn: "2023-09-24",
      term: "Prelim-1st Semester",
    },
  ]);
  const [secondTableDataAdmin, setSecondTableDataAdmin] = useState([
    {
      id: 1,
      documentName: "English1",
      submittedDate: "2023-09-24",
      approvedDate: "2024-05-15",
      approvedBy: "Dean",
    },
    {
      id: 2,
      documentName: "English1",
      submittedDate: "2023-09-24",
      approvedDate: "2024-05-15",
      approvedBy: "Department Chair",
    },
    {
      id: 3,
      documentName: "English2",
      submittedDate: "2023-09-24",
      approvedDate: "2024-05-15",
      approvedBy: "Dean",
    },
    {
      id: 4,
      documentName: "English1",
      submittedDate: "2023-09-24",
      approvedDate: "2024-05-15",
      approvedBy: "Dean",
    },
    {
      id: 5,
      documentName: "English1",
      submittedDate: "2023-09-24",
      approvedDate: "2024-05-15",
      approvedBy: "Dean",
    },
    {
      id: 6,
      documentName: "English3",
      submittedDate: "2023-09-24",
      approvedDate: "2024-05-15",
      approvedBy: "Dean",
    },
    {
      id: 7,
      documentName: "English1",
      submittedDate: "2023-09-24",
      approvedDate: "2024-05-15",
      approvedBy: "Dean",
    },
    {
      id: 8,
      documentName: "English1",
      submittedDate: "2023-09-24",
      approvedDate: "2024-05-15",
      approvedBy: "Dean",
    },
    {
      id: 9,
      documentName: "English1",
      submittedDate: "2023-09-24",
      approvedDate: "2024-05-15",
      approvedBy: "Dean",
    },
    {
      id: 10,
      documentName: "English1",
      submittedDate: "2023-09-24",
      approvedDate: "2024-05-15",
      approvedBy: "Department Chair",
    },
    {
      id: 11,
      documentName: "English1",
      submittedDate: "2023-09-24",
      approvedDate: "2024-05-15",
      approvedBy: "Department Chair",
    },
    {
      id: 12,
      documentName: "English1",
      submittedDate: "2023-09-24",
      approvedDate: "2024-05-15",
      approvedBy: "Department Chair",
    },
    {
      id: 13,
      documentName: "English1",
      submittedDate: "2023-09-24",
      approvedDate: "2024-05-15",
      approvedBy: "Department Chair",
    },
  ]);

  const { getFilteredData } = useSearchBar();
  const { visibleRecords, handleToggleRecords, showAllRecords } =
    useToggleRecords();

  // State to track filtered records
  const [filteredRecords, setFilteredRecords] = useState(firstTableDataAdmin);

  const [showSecondTable, setShowSecondTable] = useState(false);

  // Use useEffect to trigger the search when the searchTerm changes
  useEffect(() => {
    let activeData = showSecondTable
      ? secondTableDataAdmin
      : firstTableDataAdmin;

    // Apply the search term to the appropriate data
    const filtered = getFilteredData(searchTerm, activeData);
    setFilteredRecords(filtered);
  }, [searchTerm, showSecondTable, firstTableDataAdmin, secondTableDataAdmin]);

  const handleViewDocuments = () => {
    setShowSecondTable(true);
  };

  const handleBack = () => {
    setShowSecondTable(false);
  };

  const handleYearChange = (event) => {
    setSelectedYear(event.target.value);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleNewYearChange = (event) => {
    setNewYear(event.target.value);
  };

  const handleAddNewYear = () => {
    if (newYear && !years.includes(newYear)) {
      setYears([...years, newYear]);
      setNewYear("");
    }
  };

  return (
    <div className={styles["main-content"]}>
      <div className={styles.container}>
        <h1 className={styles.title}>Manage Academic Year</h1>

        {/* Dropdown to select academic year */}
        <select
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

        {/* Input to add a new academic year */}
        <div className={styles.newYearContainer}>
          <input
            type="text"
            placeholder="Add new academic year (e.g., 2024-2025)"
            value={newYear}
            onChange={handleNewYearChange}
            className={styles.newYearInput}
          />
          <button onClick={handleAddNewYear} className={styles.addButton}>
            Add Year
          </button>
        </div>

        {/* Search input for filtering */}
        <label htmlFor="filterResult">
          Filter the result
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={handleSearchChange}
            className={styles.searchInput}
            id="filterResult"
          />
        </label>

        {/* Table displaying records */}
        <div className={styles.recordList}>
          <h2>Records for {selectedYear}</h2>
          <table className={styles.table}>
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
              {!showSecondTable ? (
                filteredRecords.length > 0 ? (
                  filteredRecords.slice(0, visibleRecords).map((record) => (
                    <tr key={record.id}>
                      <td>{record.id}</td>
                      <td>{record.course}</td>
                      <td>{record.handledBy}</td>
                      <td>{record.assignedBy}</td>
                      <td>{record.completedOn}</td>
                      <td>{record.term}</td>
                      <td>
                        <button
                          className={`${styles["view-documents"]} ${styles.button}`}
                          onClick={handleViewDocuments}
                        >
                          View Documents
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center" }}>
                      No records found
                    </td>
                  </tr>
                )
              ) : filteredRecords.length > 0 ? (
                filteredRecords.slice(0, visibleRecords).map((record) => (
                  <tr key={record.id}>
                    <td>{record.id}</td>
                    <td>{record.documentName}</td>
                    <td>{record.submittedDate}</td>
                    <td>{record.approvedDate}</td>
                    <td>{record.approvedBy}</td>
                    <td>
                      <button
                        className={`${styles["view-documents"]} ${styles.button}`}
                        onClick={handleViewDocuments}
                      >
                        Preview File
                      </button>
                      <button className={`${styles.button} ${styles.download}`}>
                        Download
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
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
