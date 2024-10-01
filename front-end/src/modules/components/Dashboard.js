import React, { useState, useEffect } from "react";
import { Pie } from "react-chartjs-2";
import "chart.js/auto";
import DashboardCSS from "../styles/Dashboard.module.css";
import { useSearchBar } from "../hooks/useSearchBar";
import UseLoading from "../hooks/useLoading";
import NoRecordsFound from "../hooks/useNoRecordsFound";
import { useFetchSubmittals } from "../hooks/submittals/useFetchSubmittals";

const Dashboard = ({ type }) => {
  const isAdmin = type === "admin";

  const data = isAdmin ? [] : [] || [];

  const submittedCount = data.map((item) => item.submitted);
  const pendingCount = data.map((item) => item.not_yet_submitted);
  const resubmissionCount = data.map((item) => item.Resubmission);
  const totalCount = submittedCount + pendingCount + resubmissionCount;

  const [showSecondTable, setShowSecondTable] = useState(false);

  const [firstTableDataAdmin, setFirstTableDataAdmin] = useState([
    {
      id: 1,
      facultyName: "Dr. Alice Smith",
      courses: "Mathematics",
      status: "Not yet completed",
      assignedDate: "2023-01-15",
    },
    {
      id: 2,
      facultyName: "Prof. John Doe",
      courses: "Physics",
      status: "Not yet completed",
      assignedDate: "2023-02-10",
    },
    {
      id: 3,
      facultyName: "Prof. John Doe",
      courses: "Physics",
      status: "Not yet completed",
      assignedDate: "2023-02-10",
    },
    {
      id: 4,
      facultyName: "Prof. John Doe",
      courses: "Physics",
      status: "Not yet completed",
      assignedDate: "2023-02-10",
    },
    {
      id: 5,
      facultyName: "Prof. John Doe",
      courses: "Physics",
      status: "Not yet completed",
      assignedDate: "2023-02-10",
    },
    {
      id: 6,
      facultyName: "Prof. John Doe",
      courses: "Physics",
      status: "Not yet completed",
      assignedDate: "2023-02-10",
    },
    {
      id: 7,
      facultyName: "Prof. John Doe",
      courses: "Physics",
      status: "Not yet completed",
      assignedDate: "2023-02-10",
    },
    {
      id: 8,
      facultyName: "Prof. John Doe",
      courses: "Physics",
      status: "Not yet completed",
      assignedDate: "2023-02-10",
    },
    {
      id: 9,
      facultyName: "Prof. John Doe",
      courses: "Physics",
      status: "Not yet completed",
      assignedDate: "2023-02-10",
    },
    {
      id: 10,
      facultyName: "Prof. John Doe",
      courses: "Physics",
      status: "Not yet completed",
      assignedDate: "2023-02-10",
    },
  ]);

  const [secondTableDataAdmin, setSecondTableDataAdmin] = useState([
    {
      id: 1,
      course: "English1",
      detail: "Document 1 Details",
      status: "Not yet submitted",
      submittedDate: "2023-02-10",
    },
    {
      id: 2,
      course: "English1",
      detail: "Document 2 Details",
      status: "Submitted",
      submittedDate: "2023-02-10",
    },
    {
      id: 3,
      course: "English1",
      detail: "Document 3 Details",
      status: "Not yet submitted",
      submittedDate: "2023-02-10",
    },
    {
      id: 4,
      course: "English1",
      detail: "Document 3 Details",
      status: "Not yet submitted",
      submittedDate: "2023-02-10",
    },
    {
      id: 5,
      course: "English1",
      detail: "Document 3 Details",
      status: "Not yet submitted",
      submittedDate: "2023-02-10",
    },
    {
      id: 6,
      course: "English1",
      detail: "Document 3 Details",
      status: "Not yet submitted",
      submittedDate: "2023-02-10",
    },
    {
      id: 7,
      course: "English1",
      detail: "Document 3 Details",
      status: "Not yet submitted",
      submittedDate: "2023-02-10",
    },
    {
      id: 8,
      course: "English1",
      detail: "Document 3 Details",
      status: "Not yet submitted",
      submittedDate: "2023-02-10",
    },
    {
      id: 9,
      course: "English1",
      detail: "Document 3 Details",
      status: "Not yet submitted",
      submittedDate: "2023-02-10",
    },
    {
      id: 10,
      course: "English1",
      detail: "Document 3 Details",
      status: "Not yet submitted",
      submittedDate: "2023-02-10",
    },
  ]);

  const [firstTableDataFaculty, setFirstTableDataFaculty] = useState([
    { id: 1, course: "Endlish1", status: "Completed" },
    { id: 2, course: "Endlish1", status: "Completed" },
    { id: 3, course: "Endlish1", status: "Not yet completed" },
    { id: 4, course: "Endlish1", status: "Completed" },
    { id: 5, course: "Endlish1", status: "Completed" },
    { id: 6, course: "Endlish1", status: "Completed" },
    { id: 7, course: "Endlish1", status: "Completed" },
    { id: 8, course: "Endlish1", status: "Completed" },
    { id: 9, course: "Endlish1", status: "Completed" },
    { id: 10, course: "Endlish1", status: "Completed" },
  ]);

  const [secondTableDataFaculty, setSecondTableDataFaculty] = useState([
    {
      id: 1,
      documentName: "Document Name",
      status: "Submitted",
      uploadedDate: "2023-02-10",
      approvedDate: "2023-02-10",
    },
    {
      id: 2,
      documentName: "Document Name",
      status: "Submitted",
      uploadedDate: "2023-02-10",
      approvedDate: "2023-02-10",
    },
    {
      id: 3,
      documentName: "Document Name",
      status: "Submitted",
      uploadedDate: "2023-02-10",
      approvedDate: "2023-02-10",
    },
    {
      id: 4,
      documentName: "Document Name",
      status: "Submitted",
      uploadedDate: "2023-02-10",
      approvedDate: "2023-02-10",
    },
    {
      id: 5,
      documentName: "Document Name",
      status: "Not yet submitted",
      uploadedDate: "2023-02-10",
      approvedDate: "2023-02-10",
    },
    {
      id: 6,
      documentName: "Document Name",
      status: "Submitted",
      uploadedDate: "2023-02-10",
      approvedDate: "2023-02-10",
    },
    {
      id: 7,
      documentName: "Document Name",
      status: "Not yet submitted",
      uploadedDate: "2023-02-10",
      approvedDate: "2023-02-10",
    },
    {
      id: 8,
      documentName: "Document Name",
      status: "Submitted",
      uploadedDate: "2023-02-10",
      approvedDate: "2023-02-10",
    },
    {
      id: 9,
      documentName: "Document Name",
      status: "Submitted",
      uploadedDate: "2023-02-10",
      approvedDate: "2023-02-10",
    },
    {
      id: 10,
      documentName: "Document Name",
      status: "Not yet submitted",
      uploadedDate: "2023-02-10",
      approvedDate: "2023-02-10",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const { getFilteredData } = useSearchBar();

  // State to track filtered records
  const [filteredRecords, setFilteredRecords] = useState(firstTableDataAdmin);

  // Use useEffect to trigger the search when the searchTerm changes
  useEffect(() => {
    let activeData;

    // Determine which data to filter based on the current table and user type
    if (isAdmin) {
      activeData = showSecondTable ? secondTableDataAdmin : firstTableDataAdmin;
    } else {
      activeData = showSecondTable
        ? secondTableDataFaculty
        : firstTableDataFaculty;
    }

    // Apply the search term to the appropriate data
    const filtered = getFilteredData(searchTerm, activeData);
    setFilteredRecords(filtered);
  }, [
    searchTerm,
    isAdmin,
    showSecondTable,
    firstTableDataAdmin,
    secondTableDataAdmin,
    firstTableDataFaculty,
    secondTableDataFaculty,
  ]);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleViewDocuments = () => {
    setShowSecondTable(true);
  };

  const handleBack = () => {
    setShowSecondTable(false);
  };

  const pieData = {
    labels: ["Submitted", "Pending", "Resubmission"],
    datasets: [
      {
        data: [submittedCount, pendingCount, resubmissionCount],
        backgroundColor: ["#4CAF50", "#f87f2e", "#FFC107"],
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const label = context.label || "";
            const value = context.raw || 0;
            const percentage = ((value / totalCount) * 100).toFixed(2) + "%";
            return `${label}: ${value} (${percentage})`;
          },
        },
      },
    },
  };

  // if (loading || pieLoading) return <UseLoading />;

  const { submittals, loading, error } = useFetchSubmittals();

  if (loading) return <UseLoading />;

  if (submittals.length === 0) return <NoRecordsFound />;

  return (
    <>
      <div className={DashboardCSS["dashboard"]}>
        <div className={DashboardCSS["dashboard-card"]}>
          <div className={DashboardCSS["pie-chart-container"]}>
            <Pie data={pieData} options={options} />
          </div>
        </div>
        <div className={DashboardCSS["table-container"]}>
          <p className={DashboardCSS["matrics-title"]}>
            {`Table Matrices for ${
              isAdmin ? "Faculty" : "Your"
            } Submittal Details`}
          </p>
          {/* Search input for filtering */}
          <label htmlFor="filterResult">
            Filter the result
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={handleSearchChange}
              className={DashboardCSS.searchInput}
              id="filterResult"
            />
          </label>
          {
            <table className={DashboardCSS.table}>
              <thead>
                <tr>
                  <th>#</th>
                  {!showSecondTable ? (
                    isAdmin ? (
                      <>
                        <th>Faculty Name</th>
                        <th>Course/s Handle</th>
                        <th>Assigned Date</th>
                        <th>Status of Submittals</th>
                      </>
                    ) : (
                      <>
                        <th>Course</th>
                        <th>Status</th>
                      </>
                    )
                  ) : isAdmin ? (
                    <>
                      <th>Courses</th>
                      <th>Document Name</th>
                      <th>Status</th>
                      <th>Submitted Date</th>
                    </>
                  ) : (
                    <>
                      <th>Document Name</th>
                      <th>Status</th>
                      <th>Uploaded Date</th>
                      <th>Approved Date</th>
                    </>
                  )}
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {!showSecondTable ? (
                  filteredRecords.length > 0 ? (
                    filteredRecords.map((row) => (
                      <tr key={row.id}>
                        <td>{row.id}</td>
                        {isAdmin ? (
                          <>
                            <td>{row.facultyName}</td>
                            <td>{row.courses}</td>
                            <td>{row.assignedDate}</td>
                            <td>{row.status}</td>
                          </>
                        ) : (
                          <>
                            <td>{row.course}</td>
                            <td>{row.status}</td>
                          </>
                        )}
                        <td>
                          <button
                            onClick={handleViewDocuments}
                            className={`${DashboardCSS.button} ${DashboardCSS["view-documents"]}`}
                          >
                            View Documents
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <>
                      <tr>
                        <td
                          colSpan={isAdmin ? 6 : 4}
                          style={{ textAlign: "center" }}
                        >
                          No records found
                        </td>
                      </tr>
                    </>
                  )
                ) : filteredRecords.length > 0 ? (
                  filteredRecords.map((row) => (
                    <tr key={row.id}>
                      <td>{row.id}</td>
                      {isAdmin ? (
                        <>
                          <td>{row.course}</td>
                          <td>{row.detail}</td>
                          <td>{row.status}</td>
                          <td>{row.submittedDate}</td>
                        </>
                      ) : (
                        <>
                          <td>{row.documentName}</td>
                          <td>{row.status}</td>
                          <td>{row.uploadedDate}</td>
                          <td>{row.approvedDate}</td>
                        </>
                      )}
                      <td>
                        {row.status === "Not yet submitted" ? (
                          <button
                            className={`${DashboardCSS.button} ${DashboardCSS["submit-now"]}`}
                          >
                            Submit Now
                          </button>
                        ) : (
                          <button
                            className={`${DashboardCSS.button} ${DashboardCSS["check-document"]}`}
                          >
                            Check Document
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <>
                    <tr>
                      <td
                        colSpan={isAdmin ? 6 : 6}
                        style={{ textAlign: "center" }}
                      >
                        No records found
                      </td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          }
          {showSecondTable && (
            <button
              onClick={handleBack}
              className={`${DashboardCSS.button} ${DashboardCSS.back}`}
            >
              Back
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
