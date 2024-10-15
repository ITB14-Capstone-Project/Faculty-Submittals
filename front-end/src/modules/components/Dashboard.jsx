import React, { useState, useEffect } from "react";
import { Pie } from "react-chartjs-2";
import "chart.js/auto";
import DashboardCSS from "../styles/Dashboard.module.css";
import UseLoading from "../hooks/useLoading";
import NoRecordsFound from "../hooks/useNoRecordsFound";
import { useFetchSubmittals } from "../hooks/submittals/useFetchSubmittals";
import { useFormatDate } from "../hooks/useFormatDate";
import ProgressBar from '../hooks/ProgressBar'; 

const Dashboard = ({ type }) => {
  const isAdmin = type === "admin";
  const { submittals, submittalsLoading } = useFetchSubmittals();
  const { formatDate } = useFormatDate();

  const [showSecondTable, setShowSecondTable] = useState(false);
  const [filteredRecords, setFilteredRecords] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDocumentId, setSelectedDocumentId] = useState(null);
  const [originalRecords, setOriginalRecords] = useState([]); // New state for original records
  const [filteredDocuments, setFilteredDocuments] = useState([]); // New state for filtered documents

  useEffect(() => {
    if (submittals) {
      const submittalsData = isAdmin 
        ? submittals.map(val => ({
            id: val.id,
            facultyName: `${val.user.firstname} ${val.user.lastname}`,
            course: val.course_code,
            detail: val.document_description,
            status: val.status,
            assignedDate: val.set_document_data?.assigned_date,
            submittedDate: val.submitted_date,
            document: val.document,
          }))
        : submittals.filter(val => val.status === "approved").map(val => ({
            id: val.id,
            course: val.course_code,
            status: val.status,
            assignedDate: val.set_document_data?.assigned_date,
            submittedDate: val.submitted_date,
            document: val.document,
          }));

      setOriginalRecords(submittalsData); // Set original records
      setFilteredRecords(submittalsData); // Initialize filtered records
    }
  }, [submittals, isAdmin]);

  useEffect(() => {
    if (selectedDocumentId) {
      const filtered = submittals.filter(doc => doc.id === selectedDocumentId);
      setFilteredDocuments(filtered);
    } else {
      setFilteredDocuments([]); // Reset if no document is selected
    }
  }, [selectedDocumentId, submittals]);

  const handleSearchChange = (event) => {
    const value = event.target.value.toLowerCase();
    setSearchTerm(value);
    
    const filtered = originalRecords.filter(record =>
      record.course.toLowerCase().includes(value) ||
      (isAdmin && record.detail?.toLowerCase().includes(value))
    );
    setFilteredRecords(filtered);

    // Also filter the documents in the second table if a document is selected
    if (selectedDocumentId) {
      const filteredDoc = submittals.filter(doc => doc.id === selectedDocumentId);
      const filteredSecondTable = filteredDoc.filter(doc =>
        doc.document_name.toLowerCase().includes(value) || 
        (isAdmin && (doc.submitted_date?.toLowerCase().includes(value) || doc.updated_at?.toLowerCase().includes(value)))
      );
      setFilteredDocuments(filteredSecondTable);
    }
  };

  const handleViewDocuments = (documentId) => {
    setSelectedDocumentId(documentId);
    setShowSecondTable(true);
  };

  const handleBack = () => {
    setShowSecondTable(false);
    setSelectedDocumentId(null);
  };

  const completed = filteredRecords.filter(doc => doc.status === 'approved').length;
  const notYetCompleted = filteredRecords.filter(doc => !doc.status || doc.status !== 'approved').length;
  const totalCount = completed + notYetCompleted;

  const pieData = {
    labels: ["Completed", "Not Yet Completed"],
    datasets: [
      {
        data: [completed, notYetCompleted],
        backgroundColor: ["#4CAF50", "#f87f2e"],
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
            const percentage = totalCount ? ((value / totalCount) * 100).toFixed(2) + "%" : "0%";
            return `${label}: ${value} (${percentage})`;
          },
        },
      },
    },
  };

  if (submittalsLoading) return <UseLoading />;
  if (!submittals || submittals.length === 0) return <NoRecordsFound />;

  const totalSubmittals = filteredRecords.length;
  const progressPercentage = totalSubmittals > 0 ? (completed / totalSubmittals) * 100 : 0;

  return (
    <div className={DashboardCSS["dashboard"]}>
      {isAdmin && (
        <div className={DashboardCSS["dashboard-card"]}>
          <div className={DashboardCSS["pie-chart-container"]}>
            <Pie data={pieData} options={options} />
          </div>
        </div>
      )}

      {!isAdmin && (
        <div className="mb-4">
          <ProgressBar percentage={progressPercentage} />
        </div>
      )}

      <div className={DashboardCSS["table-container"]}>
        <p className={DashboardCSS["matrics-title"]}>
          {`Table Matrices for ${isAdmin ? "Faculty" : "Your"} Submittal Details`}
        </p>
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
                    <th>Status</th>
                  </>
                ) : (
                  <>
                    <th>Course</th>
                    <th>Status</th>
                  </>
                )
              ) : (
                <>
                  <th>Document Name</th>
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
                filteredRecords.map(row => (
                  <tr key={row.id}>
                    <td>{row.id}</td>
                    {isAdmin ? (
                      <>
                        <td>{row.facultyName}</td>
                        <td>{row.course}</td>
                        <td>{formatDate(row.assignedDate)}</td>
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
                        onClick={() => handleViewDocuments(row.id)}
                        className={`${DashboardCSS.button} ${DashboardCSS["view-documents"]}`}
                      >
                        View Documents
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={isAdmin ? 6 : 4} style={{ textAlign: "center" }}>
                    No records found
                  </td>
                </tr>
              )
            ) : filteredDocuments.length > 0 ? (
              filteredDocuments.map(row => (
                <tr key={row.id}>
                  <td>{row.id}</td>
                  {isAdmin ? (
                    <>
                      <td>{row.document_name}</td>
                      <td>{formatDate(row.submitted_date)}</td>
                      <td>{row.status === 'approved' ? formatDate(row.updated_at) : 'Not yet approved'}</td>
                    </>
                  ) : (
                    <>
                      <td>{row.document_name}</td>
                      <td>{formatDate(row.set_document_data?.assigned_date)}</td>
                      <td>{formatDate(row.updated_at)}</td>
                    </>
                  )}
                  <td>
                    {!row.status ? (
                      <button className={`${DashboardCSS.button} ${DashboardCSS["submit-now"]}`}>
                        Remind to Submit
                      </button>
                    ) : (
                      <button className={`${DashboardCSS.button} ${DashboardCSS["check-document"]}`}>
                        Check Document
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={isAdmin ? 6 : 4} style={{ textAlign: "center" }}>
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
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
  );
};

export default Dashboard;
