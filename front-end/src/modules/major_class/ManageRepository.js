// import React, { useState } from 'react';
// import ManageRepositoryCSS from '../styles/ManageRepository.module.css';
// import { FaFolder } from "react-icons/fa";
// import { Link } from 'react-router-dom';
// import { IoSearch } from "react-icons/io5";
// import { useManageRepositories } from '../hooks/useManageRepositories';

// const ManageRepository = () => {

//   const { repositories  } = useManageRepositories();

//   const [searchRepository, setSearchRepository] = useState('');

//   const filteredRepositories = repositories.filter(repo=>(
//     repo.folderName !== searchRepository.toUpperCase()
//    ?
//    repo.folderName.includes(searchRepository.toUpperCase())
//    : [] ));

//    const handleTargetFolderName = (docu) =>{

//     localStorage.setItem('selectedFolder' ,  docu);

//    }

//   return (
//     <div className={ManageRepositoryCSS['manage-repository']}>
//       <div className={ManageRepositoryCSS['manage-repository-header']}>
//         <div className={ManageRepositoryCSS['filter-repository']}>

//         <IoSearch style={{position: "absolute",
//                           marginLeft: "10px"}}/>
//           <input
//             value={searchRepository}
//             onChange={e => setSearchRepository(e.target.value)}
//             type='text'
//             style={{"padding": "5px 30px"}}
//             placeholder='Search'/>

//         </div>

//       </div>
//       <div className={ManageRepositoryCSS['repository-container']}>
//         {
//           filteredRepositories.map((item, index) => (
//             <div className={ManageRepositoryCSS['folder']} key={index}>
//               <div className={ManageRepositoryCSS['folder-header']}>
//                 <FaFolder className={ManageRepositoryCSS['folder-icon']}/>
//                 <h2>{item.folderName}</h2>
//               </div>
//               <div className={ManageRepositoryCSS['folder-body']}>
//                 <p><span><b>Date Created:</b></span> {item.dateCreated}</p>
//                 <p><span><b>Created By:</b></span> {item.createdBy}</p>
//               </div>

//               <div className={ManageRepositoryCSS['folder-action']}>
//               <Link
//                     style={{textDecoration: 'none'}}
//                     to="/admin/manage-repository-list">

//                  <button
//                  className={ManageRepositoryCSS['view']}
//                  onClick={()=>handleTargetFolderName(item.folderName)}
//                  >
//                     View
//                   </button>

//               </Link>
//               </div>

//             </div>
//           ))
//         }

//       </div>

//     </div>
//   );
// }

// export default ManageRepository;

import React, { useEffect, useState } from "react";
import styles from "../styles/SubmittedRequirements.module.css"; // Import your CSS Module
import DashboardCSS from "../styles/Dashboard.module.css";
import ManageAcademicYear from "../styles/ManageAcademicYear.module.css";
import { useSearchBar } from "../hooks/useSearchBar";
import UseLoading from "../hooks/useLoading";

const ManageRepository = () => {
  const { getFilteredData } = useSearchBar();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [showDocumentRecords, setShowDocumentRecords] = useState(false);
  const [selectedRepository, setSelectedRepository] = useState("");
  // State to track how many rows to show (initially 10 rows)
  const [visibleRecords, setVisibleRecords] = useState(10);

  // State to track whether we are showing all records or not
  const [showAllRecords, setShowAllRecords] = useState(false);

  const [repoDocuments, setRepoDocuments] = useState([
    {
      id: 1,
      handledBy: "John Doe",
      documentName: "Research Paper",
      assignedBy: "Prof. Smith",
      submittedDate: "2023-09-01",
      approvedDate: "2023-09-15",
      term: "Prelim - 1st Semester",
      academicYear: "2023-2024",
    },
    {
      id: 2,
      handledBy: "Jane Smith",
      documentName: "Final Report",
      assignedBy: "Prof. Johnson",
      submittedDate: "2023-08-25",
      approvedDate: "2023-09-10",
      term: "Finals - 2nd Semester",
      academicYear: "2023-2024",
    },
    {
      id: 3,
      handledBy: "Michael Brown",
      documentName: "Project Proposal",
      assignedBy: "Prof. Lee",
      submittedDate: "2023-07-15",
      approvedDate: "2023-08-01",
      term: "Midterm - 1st Semester",
      academicYear: "2023-2024",
    },
    {
      id: 4,
      handledBy: "Emily Clark",
      documentName: "Thesis Draft",
      assignedBy: "Prof. Davis",
      submittedDate: "2023-06-20",
      approvedDate: "2023-07-05",
      term: "Prelim - 2nd Semester",
      academicYear: "2022-2023",
    },
    {
      id: 5,
      handledBy: "David Harris",
      documentName: "Case Study",
      assignedBy: "Prof. Miller",
      submittedDate: "2023-05-12",
      approvedDate: "2023-05-30",
      term: "Finals - 1st Semester",
      academicYear: "2022-2023",
    },
    {
      id: 6,
      handledBy: "Sarah Wilson",
      documentName: "Lab Report",
      assignedBy: "Prof. Martinez",
      submittedDate: "2023-09-05",
      approvedDate: "2023-09-20",
      term: "Midterm - 2nd Semester",
      academicYear: "2023-2024",
    },
    {
      id: 7,
      handledBy: "James Taylor",
      documentName: "Business Plan",
      assignedBy: "Prof. White",
      submittedDate: "2023-08-10",
      approvedDate: "2023-08-25",
      term: "Prelim - 1st Semester",
      academicYear: "2023-2024",
    },
    {
      id: 8,
      handledBy: "Olivia Martinez",
      documentName: "Literature Review",
      assignedBy: "Prof. Walker",
      submittedDate: "2023-07-02",
      approvedDate: "2023-07-16",
      term: "Finals - 2nd Semester",
      academicYear: "2022-2023",
    },
    {
      id: 9,
      handledBy: "William Moore",
      documentName: "Feasibility Study",
      assignedBy: "Prof. Thompson",
      submittedDate: "2023-09-12",
      approvedDate: "2023-09-27",
      term: "Midterm - 1st Semester",
      academicYear: "2023-2024",
    },
    {
      id: 10,
      handledBy: "Sophia King",
      documentName: "Design Report",
      assignedBy: "Prof. Garcia",
      submittedDate: "2023-06-18",
      approvedDate: "2023-07-03",
      term: "Finals - 1st Semester",
      academicYear: "2022-2023",
    },
    {
      id: 11,
      handledBy: "Liam Scott",
      documentName: "Market Analysis",
      assignedBy: "Prof. Hall",
      submittedDate: "2023-05-20",
      approvedDate: "2023-06-05",
      term: "Prelim - 2nd Semester",
      academicYear: "2022-2023",
    },
  ]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleBack = () => {
    setShowDocumentRecords(false);
  };

  useEffect(() => {
    let activeData = !showDocumentRecords ? [] : repoDocuments;

    const filtered = getFilteredData(searchTerm, activeData);
    setFilteredData(filtered);
  }, [searchTerm, repoDocuments, showDocumentRecords]);

  const handleViewDocument = (selectedRepository) => {
    setShowDocumentRecords(true);
    setSelectedRepository(selectedRepository);
  };

  // Toggle between showing all records and showing only 10
  const handleToggleRecords = () => {
    if (showAllRecords) {
      setVisibleRecords(10); // Show only 10 rows
    } else {
      setVisibleRecords(filteredData.length); // Show all rows
    }
    setShowAllRecords(!showAllRecords); // Toggle the state
  };

  return (
    <>
      {false ? (
        <UseLoading />
      ) : (
        <>
          <div className={styles.searchHeader}>
            <h2>
              {!showDocumentRecords
                ? "Repositories"
                : `Repository [${selectedRepository}]`}
            </h2>
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>
          {!showDocumentRecords ? (
            <>
              <div className={styles.container}>
                {false ? (
                  <>Loading....</>
                ) : filteredData.length > 0 ? (
                  filteredData.map((repository, index) => (
                    <div key={index} className={styles.card}>
                      <h3 className={styles.name}>{repository.folderName}</h3>
                      <p className={styles.description}>
                        <b>Date Created: </b>
                        <span>{repository.dateCreated}</span>
                      </p>
                      <p className={styles.description}>
                        <b>Created By: </b>
                        <span style={{ textTransform: "capitalize" }}>
                          {repository.createdBy}
                        </span>
                      </p>
                      <button
                        className={styles.detailsButton}
                        onClick={() =>
                          handleViewDocument(repository.folderName)
                        }
                      >
                        View Document Records
                      </button>
                    </div>
                  ))
                ) : (
                  <>No record found.</>
                )}
              </div>
            </>
          ) : (
            <>
              <div className={styles.tableContainer}>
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
                    {filteredData.length > 0 ? (
                      filteredData
                        .slice(0, visibleRecords)
                        .map((item, index) => (
                          <tr key={index}>
                            <td>{item.id}</td>
                            <td>{item.handledBy}</td>
                            <td>{item.documentName}</td>
                            <td>{item.assignedBy}</td>
                            <td>{item.submittedDate}</td>
                            <td>{item.approvedDate}</td>
                            <td>
                              <span className={styles.term}>{item.term}</span>
                            </td>
                            <td>
                              <span className={styles.year}>
                                {item.academicYear}
                              </span>
                            </td>
                            <td>
                              <button
                                className={`${ManageAcademicYear["view-documents"]} ${ManageAcademicYear.button}`}
                              >
                                Preview File
                              </button>
                              <button
                                className={`${ManageAcademicYear.button} ${ManageAcademicYear.download}`}
                              >
                                Download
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
                    )}
                  </tbody>
                </table>
              </div>
              <button
                onClick={handleBack}
                className={`${ManageAcademicYear.back} ${ManageAcademicYear.button}`}
              >
                Back
              </button>
              {filteredData.length > 10 && (
                <button
                  onClick={handleToggleRecords}
                  className={`${ManageAcademicYear.seeMoreButton} ${ManageAcademicYear.button}`}
                >
                  {showAllRecords
                    ? "See Less"
                    : `See More (${filteredData.length - 10})`}
                </button>
              )}
            </>
          )}
        </>
      )}
    </>
  );
};

export default ManageRepository;
