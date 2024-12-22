import React, { useState, useEffect } from "react";
import GenerateReportsCSS from "../styles/GenerateReports.module.css";
import { useFetchSubmittals } from "../hooks/submittals/useFetchSubmittals";
import { useFetchTeachingLoads } from "../hooks/teaching-loads/useFetchTeachingLoads";
import UseLoading from "../hooks/useLoading";
import { useFetchAcademicYear } from "../hooks/academic-year/useFetchAcademicYear";
import { ToastContainer } from "react-toastify";
import { useToastMessage } from "../hooks/useToastMessage";

const GenerateReports = () => {
  const { notify } = useToastMessage();
  const { submittals, submittalsLoading } = useFetchSubmittals();
  const { teachingLoadsLoading } = useFetchTeachingLoads();
  const { academicYear } = useFetchAcademicYear();

  const [selectedYear, setSelectedYear] = useState("");
  const [reportType, setReportType] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedMastery, setSelectedMastery] = useState("");
  const [academicYears, setAcademicYears] = useState([]);
  const [availableCourses, setAvailableCourses] = useState([]);
  const [availableMasteries, setAvailableMasteries] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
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
  }, [academicYear]);

  useEffect(() => {
    if (submittals) {
      setAvailableCourses(
        submittals.map((submittal) => ({
          id: submittal.id,
          courseCode: submittal.course_code,
          courseDescription: submittal.masteries?.course_description || "No description available",
        }))
      );
    }
  }, [submittals]);

  useEffect(() => {
    if (submittals) {
      const masteries = submittals
        .map((submittal) => ({
          id: submittal.id,
          mastery: submittal.masteries?.mastery || "No mastery available",
        }));

      setAvailableMasteries(masteries);
    } else {
      setAvailableMasteries([]);
    }
  }, [submittals]);

  const handleYearChange = (event) => {
    setSelectedYear(event.target.value);
  };

  const handleReportTypeChange = (event) => {
    setReportType(event.target.value);
  };

  const handleCourseChange = (event) => {
    setSelectedCourse(event.target.value);
    setSelectedMastery(""); // Reset mastery when course changes
  };

  const handleMasteryChange = (event) => {
    setSelectedMastery(event.target.value);
  };

  const generateConsolidatedReport = async () => {
    setIsGenerating(true);
    try {
      const selectedAcademicYear = academicYears.find(
        (ay) => `${ay.startYear}-${ay.endYear}` === selectedYear
      );

      const response = await fetch(`${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/generate-report`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          Accept: "application/pdf",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          semester: selectedAcademicYear?.semester,
          start_year: selectedAcademicYear?.startYear,
          end_year: selectedAcademicYear?.endYear,
          course_code: selectedCourse,
          mastery: selectedMastery,
          not_completed: reportType === "not_completed",
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        notify('error', String(Object.values(data)));
        return;
      }
      const blob = await response.blob();
      const urlObj = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = urlObj;
      link.setAttribute("download", "Faculty-Submittals-Report.pdf");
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

  const isGenerateButtonDisabled = () => {
    const selectedCount = [selectedYear, reportType, selectedCourse, selectedMastery].filter(Boolean).length;
    return selectedCount > 1;
  };

  if (submittalsLoading || teachingLoadsLoading) return <UseLoading />;

  return (
    <div className={GenerateReportsCSS["generate-reports-container"]}>
      <ToastContainer />
      <h1>Generate Reports</h1>
      <div className={GenerateReportsCSS["form-container"]}>
        {[
          {
            label: "Select Academic Year",
            onChange: handleYearChange,
            type: "select",
            options: academicYears.map((ay) => ({
              key: ay.id,
              value: `${ay.startYear}-${ay.endYear}`,
              label: `${ay.startYear}-${ay.endYear} - ${
                ay.semester === "first_semester" ? "First Semester" : "Second Semester"
              }`,
            })),
          },
          {
            label: "Select Report Type",
            value: reportType,
            onChange: handleReportTypeChange,
            type: "select",
            options: [
              { value: "not_completed", label: "Not Yet Completed" },
            ],
          },
          {
            label: "Select Course Code",
            value: selectedCourse,
            onChange: handleCourseChange,
            type: "select",
            options: availableCourses.map((course) => ({
              key: course.id,
              value: course.courseCode,
              label: `${course.courseCode} - ${course.courseDescription}`,
            })),
          },
          {
            label: "Select Mastery",
            onChange: handleMasteryChange,
            type: "select",
            options: availableMasteries.map((mastery) => ({
              key: mastery.id,
              value: mastery.mastery,
              label: mastery.mastery,
            })),
          },
        ].map(({ label, value, onChange, type, options }, index) => (
          <div className={GenerateReportsCSS["form-group"]} key={index}>
            <label>{label}</label>
            {type === "select" ? (
              <select value={value} onChange={onChange}>
                <option value="">Select...</option>
                {options.map(({ key, value, label }) => (
                  <option key={key || value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            ) : (
              <input type="text" value={value} onChange={onChange} placeholder="Enter value" />
            )}
          </div>
        ))}
      </div>
      <button
        onClick={generateConsolidatedReport}
        disabled={isGenerating || isGenerateButtonDisabled()}
        className={GenerateReportsCSS["generate-button"]}
      >
        {isGenerating ? "Generating..." : "Download PDF Report"}
      </button>
    </div>
  );
};

export default GenerateReports;
