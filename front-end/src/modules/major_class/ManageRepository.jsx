import React, { useEffect, useState } from "react";
import styles from "../styles/SubmittedRequirements.module.css";
import ManageAcademicYear from "../styles/ManageAcademicYear.module.css";
import { useSearchBar } from "../hooks/useSearchBar";
import UseLoading from "../hooks/useLoading";
import { useFetchSetDocuments } from '../hooks/set-documents/useFetchSetDocuments';
import { useFormatDate } from '../hooks/useFormatDate';
import { useFetchFacultyMembers } from "../hooks/users/useFetchFacultyMembers";

const ManageRepository = () => {
  const { getFilteredData } = useSearchBar();
  const { facultyMembers, fetchFacultyMembersLoading} = useFetchFacultyMembers();
  const { setDocuments, documentsLoading } = useFetchSetDocuments();
  const { formatDate } = useFormatDate();

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [showDocumentRecords, setShowDocumentRecords] = useState(false);
  const [selectedRepository, setSelectedRepository] = useState("");
  const [visibleRecords, setVisibleRecords] = useState(10);
  const [showAllRecords, setShowAllRecords] = useState(false);
  const [repoDocuments, setRepoDocuments] = useState([]);

  useEffect(() => {
   
    if (facultyMembers && setDocuments && setDocuments.length > 0) {
      const formattedDocuments = setDocuments?.flatMap(item =>
        item.submittals
          .filter(submittal => submittal.status === "approved" )
          .map(submittal => ({
            id: item.id,
            handledBy: facultyMembers.filter( val=> item.submittals.some(submittalsId =>submittalsId.user_id === val.id )).map(data=>`${data.firstname}, ${data.lastname}`) ,
            documentName: submittal.document_name.split('.').slice(0, -1).join('.'),
            assignedBy: item.assigned_by,
            submittedDate: submittal.submitted_date,
            approvedDate: submittal.updated_at,
            term: "--",
            academicYear: "--",
            documentPath: submittal.document_path
          }))
      );
      setRepoDocuments(formattedDocuments);
      setFilteredData(formattedDocuments); 
    }
  }, [setDocuments]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleBack = () => {
    setShowDocumentRecords(false);
    setSelectedRepository(""); 
    setFilteredData(repoDocuments); 
  };

  useEffect(() => {
    const activeData = showDocumentRecords ? 
      repoDocuments.filter(doc => doc.documentName === selectedRepository) : 
      repoDocuments;
  
    const filtered = getFilteredData(searchTerm, activeData);
    setFilteredData(filtered);
  }, [searchTerm, repoDocuments, showDocumentRecords, selectedRepository]);
  
  const handleViewDocument = (selectedRepository) => {
    setShowDocumentRecords(true);
    setSelectedRepository(selectedRepository);
    
    const relatedDocuments = repoDocuments.filter(doc => doc.documentName === selectedRepository);
    setFilteredData(relatedDocuments);
  };

  const handleToggleRecords = () => {
    setVisibleRecords(showAllRecords ? 10 : filteredData.length);
    setShowAllRecords(!showAllRecords);
  };

  if (documentsLoading || fetchFacultyMembersLoading) {
    return <UseLoading />;
  }

  return (
    <div className={ManageAcademicYear.container}>
      <div className={styles.searchHeader}>
        <h2>
          {!showDocumentRecords
            ? "Repositories"
            : <div>{'Repository '}<i>({selectedRepository})</i></div>}
        </h2>
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>
      {!showDocumentRecords ? (
        <div className={styles.container}>
          {filteredData.length > 0 ? (
            filteredData.map((repository, index) => (
              <div key={index} className={styles.card}>
                <h3 className={styles.name}>{repository.documentName.toUpperCase()}</h3>
                <p className={styles.description}>
                  <b>Date Created: </b>
                  <span>{formatDate(repository.submittedDate)}</span>
                </p>
                <p className={styles.description}>
                  <b>Created By: </b>
                  <span style={{ textTransform: "capitalize" }}>
                    {repository.assignedBy}
                  </span>
                </p>
                <button
                  className={styles.detailsButton}
                  onClick={() => handleViewDocument(repository.documentName)}
                >
                  View Document Records
                </button>
              </div>
            ))
          ) : (
            <p>No records found.</p>
          )}
        </div>
      ) : (
        <div className={styles.tableContainer}>
          <button
            onClick={handleBack}
            className={`${ManageAcademicYear.back} ${ManageAcademicYear.button}`}
          >
            Back
          </button>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Handled By</th>
                <th>Document Name</th>
                <th>Assigned By</th>
                <th>Submitted Date</th>
                <th>Approved Date</th>
                <th>Term</th>
                <th>Academic Year</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length <= 0 ? (
                <tr>
                  <td colSpan="9" style={{ textAlign: "center" }}>
                    No records found
                  </td>
                </tr>
              ) : (
                filteredData.slice(0, visibleRecords).map((item, index) => (
                  <tr key={index}>
                    <td>{item.id}</td>
                    <td>{item.handledBy}</td>
                    <td>{item.documentName}</td>
                    <td>{item.assignedBy}</td>
                    <td>{formatDate(item.submittedDate)}</td>
                    <td>{formatDate(item.approvedDate)}</td>
                    <td>
                      <span className={styles.term}>{item.term}</span>
                    </td>
                    <td>
                      <span className={styles.year}>{item.academicYear}</span>
                    </td>
                    <td className={styles.actionTableData}>
                      <button className={`${ManageAcademicYear["view-documents"]} ${ManageAcademicYear.button}`}>
                        <a
                          style={{ textDecoration: 'none', color: 'white' }}
                          href={`http://127.0.0.1:8000/storage/${item.documentPath}`}
                          target="_blank" 
                          rel="noopener noreferrer" 
                        >
                          Preview File
                        </a>
                      </button>
                      <button className={`${ManageAcademicYear.button} ${ManageAcademicYear.download}`}>
                        Download
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          {filteredData.length > visibleRecords && (
            <button
              onClick={handleToggleRecords}
              className={`${ManageAcademicYear.seeMoreButton} ${ManageAcademicYear.button}`}
            >
              {showAllRecords ? "See Less" : `See More (${filteredData.length - visibleRecords})`}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ManageRepository;
