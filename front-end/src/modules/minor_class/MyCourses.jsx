import React, { useEffect, useState, useContext } from "react";
import styles from "../styles/SubmittedRequirements.module.css";
import { useSearchBar } from "../hooks/useSearchBar";
import UseLoading from "../hooks/useLoading";
import { useAssignedTeachingLoads } from "../hooks/teaching-loads/useAssignedTeachingLoads";
import { AuthContext } from "./Faculty_UI";
import { useAssignedDocuments } from "../hooks/set-documents/useAssignedDocuments";
import TeachingLoads from "./TeachingLoads";
import DocumentViewer from "./DocumentViewer";

const MyCourses = () => {
  const { email } = useContext(AuthContext);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [showDocuments, setShowDocuments] = useState(false);
  const { getFilteredData } = useSearchBar();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState([]);

  const {
    assignedTeachingLoad,
    assignedTeachingLoadLoading,
    assignedTeachingLoadError,
  } = useAssignedTeachingLoads(email);

  const {
    assignedDocuments,
    assignedDocumentsLoading,
    assignedDocumentsError,
    refetchAssignedDocuments, 
  } = useAssignedDocuments(selectedCourse);

  useEffect(() => {
    if (!assignedDocumentsLoading && !assignedTeachingLoadLoading) {
      const activeData = showDocuments
        ? assignedDocuments
        : assignedTeachingLoad;
      const filtered = getFilteredData(searchTerm, activeData);
      setFilteredData(filtered);
    }
  }, [
    searchTerm,
    assignedDocuments,
    assignedTeachingLoad,
    showDocuments,
  ]);

  const handleViewDocuments = (course) => {
    setSelectedCourse(course);
    setShowDocuments(true);
    setFilteredData(assignedDocuments);
  };

  const handleBack = () => {
    setShowDocuments(false);
    setSelectedCourse("");
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  if (assignedTeachingLoadLoading) return <UseLoading />;

  if (assignedTeachingLoadError)
    return <p>Error fetching assigned teaching loads: {assignedTeachingLoadError}</p>;

  if (showDocuments && assignedDocumentsError)
    return <p>Error fetching assigned documents: {assignedDocumentsError}</p>;

  return (
    <>
      {assignedDocumentsLoading && showDocuments ? (
        <UseLoading />
      ) : (
        <>
          <div className={styles.searchHeader}>
            <h2>
              Faculty Submittals
              <small>
                {selectedCourse && ` ( ${selectedCourse.toUpperCase()} )`}
              </small>
            </h2>
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>

          {!assignedDocumentsLoading && showDocuments ? (
            <DocumentViewer
              documents={filteredData}
              onBack={handleBack}
              selectedCourse={selectedCourse}
              refetchAssignedDocuments={refetchAssignedDocuments}  
            />
          ) : (
            <TeachingLoads
              teachingLoads={filteredData}
              onViewDocuments={handleViewDocuments}
            />
          )}
        </>
      )}
    </>
  );
};

export default MyCourses;
