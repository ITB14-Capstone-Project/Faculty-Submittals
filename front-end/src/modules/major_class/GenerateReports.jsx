import React, { useState } from "react";
import GenerateReportsCSS from "../styles/GenerateReports.module.css";
import ManageAcademicYearCSS from "../styles/ManageAcademicYear.module.css";

const GenerateReports = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedSemester, setSelectedSemester] = useState("");
  const semesters = [
    "First Semester A.Y. 2023-2024",
    "Second Semester A.Y. 2023-2024",
  ];

  const fields = [
    {
      Course: "CCS112",
      Filename: "Learning Materials.pdf",
      description: "Excepteur sint occaecat.",
      fileSize: 25,
      document: "OBTLP",
      requiredFilename: "Filename 1",
      dueDate: "May 28, 2024",
    },
    {
      Course: "CCS112",
      Filename: "Exam.pdf",
      description: "mollit anim id est laborum.",
      fileSize: 25,
      document: "Exam",
      requiredFilename: "Filename 2",
      dueDate: "May 26, 2024",
    },
  ];

  const handleGenerateReport = () => {
    setIsGenerating(true);

    setTimeout(() => {
      setIsGenerating(false);
      alert(`Portfolio Generated Successfully`);
    }, 2000);
  };

  return (
    <div className={`${GenerateReportsCSS["generate-reports-container"]} ${ManageAcademicYearCSS['container']}`}>
      <h1>Repository 1</h1>
      <div className={GenerateReportsCSS["course-list-controls"]}>
        <div className="semester-select">
          <label>Select a semester</label>
          <select
            id="semester-select"
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
          >
            {semesters.map((semester, index) => (
              <option key={index} value={semester}>
                {semester}
              </option>
            ))}
          </select>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Course</th>
            <th>Filename</th>
            <th>Description</th>
            <th>File Size</th>
            <th>Document</th>
            <th>Required Filename</th>
            <th>Due Date</th>
          </tr>
        </thead>
        <tbody>
          {fields.map((field, index) => (
            <tr key={index}>
              <td>{field.Course}</td>
              <td>{field.Filename}</td>
              <td>{field.description}</td>
              <td>
                <div>
                  <label>File Size (MB): </label>
                  <input
                    type="text"
                    id={`fileSize_${index}`}
                    value={`${field.fileSize} MB`}
                    readOnly
                    className={GenerateReportsCSS["file-size-display"]}
                  />
                </div>
              </td>
              <td>{field.document}</td>
              <td>{field.requiredFilename}</td>
              <td>{field.dueDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button
        onClick={handleGenerateReport}
        disabled={isGenerating}
        className={GenerateReportsCSS["generate-button"]}
      >
        {isGenerating ? "Generating Report..." : "Generate Report"}
      </button>
    </div>
  );
};

export default GenerateReports;
