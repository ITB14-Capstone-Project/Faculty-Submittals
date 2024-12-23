import React, { useState, useEffect } from "react";
import GenerateReportsCSS from "../styles/GenerateReports.module.css";
import { useFetchSubmittals } from "../hooks/submittals/useFetchSubmittals";
import { useFetchTeachingLoads } from "../hooks/teaching-loads/useFetchTeachingLoads";
import UseLoading from "../hooks/useLoading";
import { useFetchAcademicYear } from "../hooks/academic-year/useFetchAcademicYear";
import { ToastContainer } from "react-toastify";
import { useToastMessage } from "../hooks/useToastMessage";
import Multiselect from 'multiselect-react-dropdown';
import { useFetchMastery } from "../hooks/mastery/useFetchMastery";

const GenerateReports = () => {
  const { notify } = useToastMessage();
  const { submittals, submittalsLoading } = useFetchSubmittals();
  const { distinctMasteryData } = useFetchMastery()
  const { teachingLoadsLoading } = useFetchTeachingLoads();
  const { academicYear } = useFetchAcademicYear();

  // Use arrays for multi-select, and a single value for single-select
  const [selectedYear, setSelectedYear] = useState(null); // Single selection for Academic Year
  const [reportType, setReportType] = useState([]); // Single selection for Report Type
  const [selectedDocumentName, setSelectedDocumentName] = useState([]); // Multi-select for Course Codes
  const [selectedMastery, setSelectedMastery] = useState([]); // Multi-select for Mastery
  const [academicYears, setAcademicYears] = useState([]);
  const [availableDocuments, setAvailableDocuments] = useState([]);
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
      setAvailableDocuments(
        submittals.map((submittal) => ({
          id: submittal.id,
          documentName: submittal.set_document_data?.document_name || '',
        }))
      );
    }
   
  }, [submittals]);

  useEffect(() => {
    if (distinctMasteryData) {
      const masteries = distinctMasteryData.map((master) => ({
        id: master.id,
        mastery: master.mastery  || '',
      }));
      setAvailableMasteries(masteries);
    } else {
      setAvailableMasteries([]);
    }
  }, [distinctMasteryData]);

  const generateConsolidatedReport = async () => {
    setIsGenerating(true);
    try {
      const data = {
        semester: selectedYear.map((val) => val.value?.semester).filter(Boolean), 
        start_year: selectedYear.map((val) => val.value?.startYear).filter(Boolean), 
        end_year: selectedYear.map((val) => val.value?.endYear).filter(Boolean), 
        document_name: selectedDocumentName?.map((doc) => doc.value).filter(Boolean), 
        mastery: selectedMastery?.map((mastery) => mastery.value).filter(Boolean), 
        not_completed: reportType?.map((report) => report.value).filter(Boolean),
        
      };
      // console.log(data)
      const response = await fetch(`${import.meta.env.VITE_APP_BACKEND_URL}/api/admin/generate-report`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          Accept: "application/pdf",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const data = await response.json();
        notify("error", String(Object.values(data)));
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
    const selectedCount = [selectedYear, reportType, selectedDocumentName.length, selectedMastery.length].filter(Boolean).length;
    return selectedCount <= 1;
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
            value: selectedYear,
            onChange: setSelectedYear,
            type: "multiselect",
            isMulti: false,
            options: academicYears.map((ay) => ({
              key: ay.id,
              value: ay,
              label: `${ay.startYear}-${ay.endYear} - ${ay.semester === "first_semester" ? "First Semester" : "Second Semester"}`,
            })),
          },
          {
            label: "Select Report Type",
            value: reportType,
            onChange: setReportType,
            type: "multiselect",
            isMulti: false,
            options: [{ value: "not_completed", label: "Not Yet Completed" }],
          },
          {
            label: "Select Document",
            value: selectedDocumentName,
            onChange: setSelectedDocumentName,
            type: "multiselect",
            isMulti: true,
            options: availableDocuments.map((course) => ({
              key: course.id,
              value: course.documentName,
              label: course.documentName,
            })),
          },
          {
            label: "Select Mastery",
            value: selectedMastery,
            onChange: setSelectedMastery,
            type: "multiselect",
            isMulti: true,
            options: availableMasteries.map((mastery) => ({
              key: mastery.id,
              value: mastery?.mastery,
              label: mastery?.mastery,
            })),
          },
        ].map(({ label, value, onChange, isMulti, type, options }, index) => (
          <div className={GenerateReportsCSS["form-group"]} key={index}>
            <label>{label}</label>
            {type === "multiselect" ? (
              <Multiselect
                options={options}
                selectedValues={value}
                onSelect={onChange}
                onRemove={onChange}
                displayValue="label"
                placeholder="Select..."
                closeIcon="cancel"
                showCheckbox={true}
                isObject={true}
                isMulti={isMulti}
              />
            ) : (
              <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder="Enter value" />
            )}
          </div>
        ))}
      </div>

      <button
        onClick={generateConsolidatedReport}
        disabled={isGenerateButtonDisabled()}
        className={GenerateReportsCSS["generate-button"]}
      >
        {isGenerating ? "Generating..." : "Download PDF Report"}
      </button>
    </div>
  );
};

export default GenerateReports;
