import React, { useState, useEffect } from "react";
import GenerateReportsCSS from "../styles/GenerateReports.module.css";
import SubmittedRequirementsCSS from "../styles/SubmittedRequirements.module.css";
import { useFetchSubmittals } from "../hooks/submittals/useFetchSubmittals";
import { useFetchTeachingLoads } from "../hooks/teaching-loads/useFetchTeachingLoads";
import UseLoading from "../hooks/useLoading";

const GenerateReports = () => {
  const { submittals, submittalsLoading } = useFetchSubmittals();
  const { teachingLoads, teachingLoadsLoading } = useFetchTeachingLoads();

  const [selectedYear, setSelectedYear] = useState("2023-2024");
  const [selectedSemester, setSelectedSemester] = useState("");
  const [semesterReportData, setSemesterReportData] = useState([]);
  const [documentReportData, setDocumentReportData] = useState([]);
  const [isGeneratingBySemester, setIsGeneratingBySemester] = useState(false);
  const [isGeneratingByDocument, setIsGeneratingByDocument] = useState(false);

  useEffect(() => {
    if (submittals) setSemesterReportData(submittals);
    if (teachingLoads) setDocumentReportData(teachingLoads);

    if (teachingLoads && teachingLoads.set_document_data) {
      setCurrentAcademicYear(teachingLoads.set_document_data.assigned_date);
    }
  }, [submittals, teachingLoads]);

  // Function to handle filtering of semester reports based on selected academic year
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
    handleSearchAndFilter(); // Apply filter when the year changes
  };

  const generateReport = async (url, filename, setIsGenerating) => {
    setIsGenerating(true);
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: { Accept: "application/pdf" },
      });

      if (!response.ok) throw new Error(`Failed to generate report`);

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

  // Filter and render reports based on academic year and semester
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
                    value={`${field.size} MB`}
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
    </div>
  );
};

export default GenerateReports;
