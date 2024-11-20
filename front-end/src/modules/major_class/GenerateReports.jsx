import React, { useState, useEffect } from "react";
import GenerateReportsCSS from "../styles/GenerateReports.module.css";
import SubmittedRequirementsCSS from "../styles/SubmittedRequirements.module.css";
import { useFetchSubmittals } from "../hooks/submittals/useFetchSubmittals";
import { useFetchTeachingLoads } from "../hooks/teaching-loads/useFetchTeachingLoads";
import UseLoading from "../hooks/useLoading";

const GenerateReports = () => {
  const { submittals, notYetCompletedSubmittals, submittalsLoading } = useFetchSubmittals();
  const { teachingLoads, teachingLoadsLoading } = useFetchTeachingLoads();
  const [selectedYear, setSelectedYear] = useState("2023-2024");
  const [semesterReportData, setSemesterReportData] = useState([]);
  const [documentReportData, setDocumentReportData] = useState([]);
  const [notYetCompletedData, setnotYetCompletedData] = useState([]);
  const [isGeneratingBySemester, setIsGeneratingBySemester] = useState(false);
  const [isGeneratingByDocument, setIsGeneratingByDocument] = useState(false);
  const [isGeneratingByNotYetCompleted, setisGeneratingByNotYetCompleted] = useState(false);

  const formatSize = (size) => {
    if (size >= 1073741824) {
      return (size / 1073741824).toFixed(2) + ' GB';
    } else if (size >= 1048576) {
      return (size / 1048576).toFixed(2) + ' MB';
    } else if (size >= 1024) {
      return (size / 1024).toFixed(2) + ' KB';
    } else {
      return size + ' Bytes';
    }
  };


  useEffect(() => {
    if (teachingLoads){
      setDocumentReportData(teachingLoads);
    } 
    if (teachingLoads && teachingLoads.set_document_data) {
      setCurrentAcademicYear(teachingLoads.set_document_data.assigned_date);
    }
    if(notYetCompletedSubmittals){
      setnotYetCompletedData(notYetCompletedSubmittals)
    }

  }, [submittals, teachingLoads, notYetCompletedSubmittals]);

  const handleSearchAndFilter = () => {
    const filteredSemesterReportData = submittals.filter((field) => {
      const [startYear, endYear] = selectedYear.split("-").map(Number);
      const submissionYear = new Date(field.submitted_date).getFullYear();

      return submissionYear >= startYear && submissionYear <= endYear;
    });

    setSemesterReportData(filteredSemesterReportData);
  };

  // Handle Year Change
  const handleYearChange = (event) => {
    setSelectedYear(event.target.value);
    handleSearchAndFilter(); 
  };

  const generateReport = async (url, filename, setIsGenerating) => {
    setIsGenerating(true);
    try {
      const response = await fetch(url, {
        method: "GET", 
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
            Accept: "application/pdf , application/json"
          }
        });

  
      if (!response.ok) {
          const data = await response.json();
          const message = data;
          console.log(Object.values(message));
          return;
}

      const blob = await response.blob();
      const urlObj = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = urlObj;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(urlObj);
    } catch (error) {
      console.error("Error generating report:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const generateReportBySemester = () => {
    generateReport(
      "http://127.0.0.1:8000/api/admin/report-per-semester",
      "semester-report.pdf",
      setIsGeneratingBySemester
    );
  };

  const generateReportByDocument = () => {
    generateReport(
      "http://127.0.0.1:8000/api/admin/report-per-document",
      "document-report.pdf",
      setIsGeneratingByDocument
    );
  };

  const generateReportByNotYetCompleted = () => {
    generateReport(
      "http://127.0.0.1:8000/api/admin/report-per-not-completed",
      "not-yet-completed-report.pdf",
      setisGeneratingByNotYetCompleted
    );
  };

  useEffect(() => {
    handleSearchAndFilter();
  }, [selectedYear, submittals]);

  if (submittalsLoading || teachingLoadsLoading) return <UseLoading />;

  return (
    <div className={SubmittedRequirementsCSS.container}>
      <div className={GenerateReportsCSS["generate-reports-container"]}>
        <h1>Reports by Semester</h1>
        <div className={GenerateReportsCSS["course-list-controls"]}>
          <div className="year-select">
            <label>Select Academic Year</label>
            <select
              id="year-select"
              value={selectedYear}
              onChange={handleYearChange}
            >
              <option value="2023-2024">2023-2024</option>
              <option value="2022-2023">2022-2023</option>
            </select>
          </div>

        </div>

        <table className={GenerateReportsCSS["reports-table"]}>
          <thead>
            <tr>
              <th>#</th>
              <th>Document</th>
              <th>Description</th>
              <th>File Name</th>
              <th>File Size (MB)</th>
            </tr>
          </thead>
          <tbody>
            {semesterReportData.map((field, index) => (
              <tr key={index}>
                <td>{field.id}</td>
                <td>{field.set_document_data.document_name}</td>
                <td>{field.set_document_data.document_description}</td>
                <td>{field.document_name}</td>
                <td>
                  <input
                    type="text"
                    value={formatSize(field.size)}
                    readOnly
                    className={GenerateReportsCSS["file-size-display"]}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          onClick={generateReportBySemester}
          disabled={isGeneratingBySemester}
          className={GenerateReportsCSS["generate-button"]}
        >
          {isGeneratingBySemester ? "Generating Report..." : "Download PDF Report"}
        </button>
      </div>

      <div className={GenerateReportsCSS["generate-reports-container"]}>
        <h2>Reports by Document</h2>

        <table className={GenerateReportsCSS["reports-table"]}>
          <thead>
            <tr>
              <th>#</th>
              <th>Faculty ID</th>
              <th>Course</th>
              <th>Full Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {documentReportData.map((field, index) => (
              <tr key={index}>
                <td>{field.id}</td>
                <td>{field.user_id}</td>
                <td>{field.course}</td>
                <td>{`${field.users?.firstname}, ${field.users?.lastname}`}</td>
                <td>{field.users?.email}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          onClick={generateReportByDocument}
          disabled={isGeneratingByDocument}
          className={GenerateReportsCSS["generate-button"]}
        >
          {isGeneratingByDocument ? "Generating Report..." : "Download PDF Report"}
        </button>
      </div>

      <div className={GenerateReportsCSS["generate-reports-container"]}>
        <h2>Reports by Not Yet Completed</h2>

        <table className={GenerateReportsCSS["reports-table"]}>
          <thead>
            <tr>
              <th>#</th>
              <th>Faculty ID</th>
              <th>Course</th>
              <th>Email</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {notYetCompletedData?.map((field, index) => (
              <tr key={index}>
                <td>{field.id}</td>
                <td>{field.teaching_load?.user_id}</td>
                <td>{field.course}</td>
                <td>{field.teaching_load?.email}</td>
                <td>{field.submittals.length > 0 ? field?.submittals?.map(val=>val.status) : "Not Yet Submitted"}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          onClick={generateReportByNotYetCompleted}
          disabled={isGeneratingByNotYetCompleted}
          className={GenerateReportsCSS["generate-button"]}
        >
          {isGeneratingByNotYetCompleted ? "Generating Report..." : "Download PDF Report"}
        </button>
      </div>

    </div>
  );
};

export default GenerateReports;
