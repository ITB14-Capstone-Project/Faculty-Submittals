// import React, { useState, useEffect, useContext } from "react";
// import MyCoursesCSS from "../styles/MyCourses.module.css";
// import { IoSearch } from "react-icons/io5";
// import {
//   FaExclamationCircle,
//   FaCheckCircle,
//   FaQuestionCircle,
//   FaTrash,
// } from "react-icons/fa";
// import { useAssignedTeachingLoads } from "../hooks/teaching-loads/useAssignedTeachingLoads";
// import { AuthContext } from "../minor_class/Faculty_UI";

// const CoursesList = () => {
//   const FormatDate = (date) => {
//     const getDate = new Date(date);
//     return getDate.toDateString();
//   };

//   const handleAttachFile = (event, index) => {
//     const file = event.target.files[0];
//   };

//   const [searchDocument, setSearchDocument] = useState("");

//   const filterDocument = [].filter((docu) =>
//     searchDocument
//       ? docu.courseCode.toLowerCase().includes(searchDocument.toLowerCase())
//       : true
//   );

//   const handleClearFile = (index) => {
//     const dialog = window.confirm("Are you sure you want to remove this file?");

//     if (dialog) {
//       alert("Successfully removed!");
//     }
//   };

//   const handleSubmitFile = async (index) => {};

//   const handleResubmitFile = async (facultyId, index) => {};

//   const getStatusIcon = (status) => {
//     switch (status) {
//       case "submitted":
//         return <FaCheckCircle className={MyCoursesCSS["check"]} />;
//       case "Approved":
//         return <FaCheckCircle className={MyCoursesCSS["check"]} />;
//       case "not yet submitted":
//         return <FaExclamationCircle className={MyCoursesCSS["danger"]} />;
//       case "Resubmission":
//         return <FaQuestionCircle className={MyCoursesCSS["resubmit"]} />;
//       default:
//         return null;
//     }
//   };

//   const { role, id, email } = useContext(AuthContext);

//   const {
//     assignedTeachingLoad,
//     assignedTeachingLoadLoading,
//     assignedTeachingLoadError,
//   } = useAssignedTeachingLoads(email);

//   useEffect(() => {

//   }, [assignedTeachingLoad, assignedTeachingLoadLoading])

//   return (
//     <div className={MyCoursesCSS["course-list"]}>
//       <div className={MyCoursesCSS["search-course-list"]}>
//         <IoSearch className={MyCoursesCSS["magnify-search"]} />
//         <input
//           type="text"
//           placeholder="Search"
//           value={searchDocument}
//           onChange={(e) => setSearchDocument(e.target.value)}
//         />
//       </div>

//       <div className={MyCoursesCSS["course-list-header"]}>
//         <h1>Faculty Submittals</h1>
//       </div>

//       <div className={MyCoursesCSS["course-document-cards"]}>
//         {filterDocument.map((document, index) => (
//           <div key={index} className={MyCoursesCSS["document-card"]}>
//             <div className={MyCoursesCSS["top-card"]}>
//               <div className={MyCoursesCSS["top-left-card"]}>
//                 <h1>{document.courseCode}</h1>
//                 <p>
//                   <span>
//                     <b>Required Filename:</b>
//                   </span>{" "}
//                   {document.requiredFileName}
//                 </p>
//                 <p>
//                   <span>
//                     <b>Due Date:</b>
//                   </span>{" "}
//                   {FormatDate(document.dueDate)}
//                 </p>
//               </div>
//               <div className={MyCoursesCSS["top-right-card"]}>
//                 {getStatusIcon(document.status)}
//               </div>
//             </div>

//             <div className={MyCoursesCSS["mid-card"]}>
//               {document.status === "Resubmission" ||
//               document.status === "not yet submitted" ? (
//                 <>
//                   <button
//                     className={
//                       document.document
//                         ? MyCoursesCSS["delete-file-button"]
//                         : MyCoursesCSS["none"]
//                     }
//                     onClick={() => handleClearFile(index)}
//                   >
//                     <FaTrash
//                       style={{ display: "flex", alignItems: "center" }}
//                     />
//                   </button>
//                 </>
//               ) : null}

//               {document.status !== "submitted" ? (
//                 <>
//                   <input
//                     value={
//                       document.document
//                         ? document.document.name || document.original_file_name
//                         : "Your file will appear here..."
//                     }
//                     type="text"
//                     disabled
//                   />

//                   {document.document ? (
//                     <>
//                       {document.status !== "Resubmission" &&
//                         document.status !== "Approved" && (
//                           <button
//                             className={MyCoursesCSS["submit-file-button"]}
//                             onClick={() => handleSubmitFile(index)}
//                           >
//                             Submit
//                           </button>
//                         )}

//                       {document.status === "Resubmission" && (
//                         <button
//                           className={MyCoursesCSS["resubmit-file-button"]}
//                           onClick={() =>
//                             handleResubmitFile(document.facultyId, index)
//                           }
//                         >
//                           Resubmission
//                         </button>
//                       )}
//                     </>
//                   ) : (
//                     <label className={MyCoursesCSS["mid-card-button"]}>
//                       Choose File
//                       <input
//                         type="file"
//                         onChange={(e) => handleAttachFile(e, index)}
//                       />
//                     </label>
//                   )}
//                 </>
//               ) : null}
//             </div>

//             <div className={MyCoursesCSS["bottom-card"]}>
//               <h4>
//                 <span>Assigned By:</span> {document.createdBy}
//               </h4>
//               <p>
//                 <span>Posted Date:</span> {FormatDate(document.postedDate)}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CoursesList;


import React, { useEffect, useState, useContext } from "react";
import styles from "../styles/SubmittedRequirements.module.css";
import { useSearchBar } from "../hooks/useSearchBar";
import UseLoading from "../hooks/useLoading";
import { useAssignedTeachingLoads } from "../hooks/teaching-loads/useAssignedTeachingLoads";
import { AuthContext } from "../minor_class/Faculty_UI";
import { useAssignedDocuments } from "../hooks/set-documents/useAssignedDocuments";
import TeachingLoads from "./TeachingLoads";
import DocumentViewer from "./DocumentViewer";

const MyCourses = () => {
  const { email } = useContext(AuthContext);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [showDocuments, setShowDocuments] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const { getFilteredData } = useSearchBar();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState([]);

  // Fetch teaching loads for the current user
  const {
    assignedTeachingLoad,
    assignedTeachingLoadLoading,
    assignedTeachingLoadError,
  } = useAssignedTeachingLoads(email);

  // Fetch documents for the selected course
  const {
    assignedDocuments,
    assignedDocumentsLoading,
    assignedDocumentsError,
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
    // setFilteredData(assignedTeachingLoad);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  if (assignedTeachingLoadLoading) return <UseLoading />;

  if (assignedTeachingLoadError)
    return (
      <p>Error fetching assigned teaching loads: {assignedTeachingLoadError}</p>
    );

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
