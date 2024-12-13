import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import styles from "../styles/SubmittedRequirements.module.css";
import SetDocumentCSS from "../styles/SetDocuments.module.css";
import mayCSS from "../styles/ManageAcademicYear.module.css";
import { useSearchBar } from "../hooks/useSearchBar";
import UseLoading from "../hooks/useLoading";
import { useFetchFacultyMembers } from "../hooks/users/useFetchFacultyMembers";
import { useAssignedTeachingLoads } from "../hooks/teaching-loads/useAssignedTeachingLoads";
import { useFetchTeachingLoads } from "../hooks/teaching-loads/useFetchTeachingLoads";
import NoRecordsFound from "../hooks/useNoRecordsFound";

const SubmittedRequirements = () => {
  const [selectedId, setSelectedId] = useState(null);
  const location = useLocation();
  const {
    email = [], 
    document = [],
    selectedCourses = [],
  } = location.state || {};
  const [submittedEmail, setSubmittedEmail] = useState(null);
  const [showCourses, setShowCourses] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState("");

  const {
    facultyMembers,
    fetchFacultyMembersLoading,
    fetchFacultyMembersError,
  } = useFetchFacultyMembers();
  const {
    assignedPerFaculty,
    assignedTeachingLoad,
    assignedTeachingLoadLoading,
    assignedTeachingLoadError,
  } = useAssignedTeachingLoads(submittedEmail);

  const {
    submittalsSummary,
    submittalsSummaryLoading,
    submittalsSummaryError,
  } = useFetchTeachingLoads();

  const { getFilteredData } = useSearchBar();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState([]);

  const [ filteredOtherSubmittals , setfilteredOtherSubmittals ] = useState([])

  const navigate = useNavigate();

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  useEffect(() => {
    if (!fetchFacultyMembersLoading || !assignedTeachingLoadLoading) {
      const activeData = showCourses ? assignedTeachingLoad : facultyMembers;
      const filtered = getFilteredData(searchTerm, activeData);
      setFilteredData(filtered);
    }

    if(assignedPerFaculty && submittedEmail ){
      setfilteredOtherSubmittals(assignedPerFaculty)
    }
  }, [
    searchTerm,
    facultyMembers,
    assignedPerFaculty,
    assignedTeachingLoad,
    fetchFacultyMembersLoading,
    assignedTeachingLoadLoading,
    showCourses,
  ]);

  const handleViewDocuments = (faculty) => {
    setSelectedId(faculty.id);
    setSubmittedEmail(faculty.email);
    setShowCourses(true);
    setSearchTerm(""); 
    setSelectedFaculty(` ( ${faculty.lastname}, ${faculty.firstname} )`.toUpperCase());
  };

  const handleBack = () => {
    setShowCourses(false);
    setFilteredData(facultyMembers);
    setSelectedFaculty("");
    navigate("/admin/submitted-requirements", {
      state: { email: [], document: [], selectedCourses: [] },
    });
  };

  const getButtonLabel = (faculty) => {
    if (submittedEmail === faculty.email) {
      return assignedTeachingLoadLoading
        ? "Fetching..."
        : "View Submitted Documents";
    }
    return "View Submitted Documents";
  };

  const getButtonLabelForFaculty = (faculty) => {
    if (submittedEmail === faculty.email) {
      return assignedTeachingLoadLoading
        ? "Fetching..."
        : "View By Faculty";
    }
    return "View By Faculty";
  };

  // Handle errors if any
  if (fetchFacultyMembersError) {
    return <div>Error fetching faculty members: {fetchFacultyMembersError}</div>;
  }

  if (assignedTeachingLoadError && showCourses) {
    return <div>Error fetching assigned teaching loads: {assignedTeachingLoadError}</div>;
  }

  if (fetchFacultyMembersLoading || submittalsSummaryLoading || assignedTeachingLoadLoading)
    return <UseLoading />;

  const handleViewByFaculty = (faculty) => {
    navigate("/admin/faculty-member-list", {
      state: {
        facultyId: faculty.id,
        facultyEmail: faculty.email,
        document: console.log(filteredOtherSubmittals)
      },
    });
  };

  return (
    <>
      {assignedTeachingLoadLoading && showCourses ? (
        <UseLoading />
      ) : (
        <>
          <div className={styles.searchHeader}>
            <h2>
              Faculty Members<small>{selectedFaculty}</small>
            </h2>
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>
          {showCourses && (
            <button onClick={handleBack} className={`${mayCSS.button} ${mayCSS.back}`}>
              Back
            </button>
          )}

          {showCourses ? (
            <div className={styles.container}>
              {filteredData.length <= 0 ? (
                <NoRecordsFound />
              ) : (
                <table id={SetDocumentCSS["tabular-design"]}>
                  <thead>
                    <tr>
                      <th>Course</th>
                      <th>Description</th>
                      <th>Documents Submitted</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.map((course, index) => {
                      const isSelected = selectedCourses.length === 0 ? selectedCourses.includes(course?.course) : '';
                      return (
                        <tr key={index} className={isSelected ? styles.selectedRow : ""}>
                          <td>{course?.course}</td>
                          <td>{course?.course_description}</td>
                          <td>
                            <small>
                              <b>
                                {submittalsSummary?.submittals_summary[`${course.course}`]
                                  ? `${submittalsSummary?.submittals_summary[`${course.course}`]}`
                                  : `0`}
                              </b>{" "}
                              out of{" "}
                              <b>
                                {submittalsSummary?.assigned_documents_summary?.[course.course] ?? 0}
                              </b>{" "}
                              documents have been submitted for this course.
                            </small>
                          </td>
                          <td>
                            <Link to="/admin/faculty-member-list" state={{ course, id: selectedId, document }}>
                              <button className={styles.detailsButton}>View Documents</button>
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          ) : (
            <div className={styles.container}>
              {filteredData.length > 0 ? (
                <table id={SetDocumentCSS["tabular-design"]}>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Position</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.map((faculty, index) => {
                      const isSelected = email.length <= 0 || faculty.email !== email ? "" : email;
                      return (
                        <tr className={isSelected ? styles.selectedRow : ""} key={index}>
                          <td>{`${faculty.lastname?.toUpperCase()}, ${faculty.firstname.toUpperCase()}`}</td>
                          <td>{faculty?.email}</td>
                          <td>Faculty Member</td>
                          <td>
                            <button
                              className={styles.detailsButton}
                              onClick={() => handleViewDocuments(faculty)}
                            >
                              {getButtonLabel(faculty)}
                            </button>
                            <button
                              style={{ marginLeft: '10px', backgroundColor: "#ffa500", color: 'black'}}
                              className={styles.detailsButton}
                              onClick={() => handleViewByFaculty(faculty)} 
                            >
                              {getButtonLabelForFaculty(faculty)}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <>No Records Found.</>
              )}
            </div>
          )}
        </>
      )}
    </>
  );
};

export default SubmittedRequirements;
