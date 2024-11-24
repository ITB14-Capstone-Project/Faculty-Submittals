import React, { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import styles from "../styles/SubmittedRequirements.module.css";
import mayCSS from "../styles/ManageAcademicYear.module.css";
import { useSearchBar } from "../hooks/useSearchBar";
import UseLoading from "../hooks/useLoading";
import { useFetchFacultyMembers } from "../hooks/users/useFetchFacultyMembers";
import { useFetchTeachingLoads } from "../hooks/teaching-loads/useFetchTeachingLoads";
import { useAssignedTeachingLoads } from "../hooks/teaching-loads/useAssignedTeachingLoads";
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
  }, [
    searchTerm,
    facultyMembers,
    assignedTeachingLoad,
    fetchFacultyMembersLoading,
    assignedTeachingLoadLoading,
    showCourses,
  ]);

  const handleViewDocuments = (faculty) => {
    setSelectedId(faculty.id);
    setSubmittedEmail(faculty.email);
    setShowCourses(true);
    setSelectedFaculty(
      ` ( ${faculty.lastname}, ${faculty.firstname} )`.toUpperCase()
    );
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

  if (fetchFacultyMembersError) {
    return (
      <div>Error fetching faculty members: {fetchFacultyMembersError}</div>
    );
  }
  if (assignedTeachingLoadError && showCourses) {
    return (
      <div>
        Error fetching assigned teaching loads: {assignedTeachingLoadError}
      </div>
    );
  }

  if (fetchFacultyMembersLoading || submittalsSummaryLoading || assignedTeachingLoadLoading) return <UseLoading />;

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
            <button
              onClick={handleBack}
              className={`${mayCSS.button} ${mayCSS.back}`}
            >
              Back
            </button>
          )}

          {showCourses ? (
            <div className={styles.container}>
              {filteredData.length <= 0 ? (
                <NoRecordsFound />
              ) : (
                filteredData?.map((course, index) => {
                  const isSelected =
                    selectedCourses.length <= 0 ||
                    selectedCourses !== course?.course
                      ? ""
                      : selectedCourses;
                  return (
                    <div
                      key={index}
                      className={`${styles.card} ${
                        isSelected ? styles.selectedCard : ""
                      }`}
                    >
                      <h3 className={styles.name}>{`${course?.course}`}</h3>
                      <p className={styles.description}>
                        {course?.course_description}
                      </p>
                      <Link
                        to="/admin/faculty-member-list"
                        state={{ course, id: selectedId, document }}
                      >

                        {/* { submittalsSummary.submittals_summary.length <= 0  ? ( */}
                          {/* <button 
                          className={`${styles.disabled}`}
                          disabled
                        >
                          View Documents
                        </button> */}
                        {/* ) : ( */}
                          <button 
                          className={`${styles.detailsButton}`}
                        >
                          View Documents
                        </button>

                        {/* )} */}

                      </Link>

                      <div style={{ marginTop: "10px" }}>
                        <small>
                          <b>
                            {" "}
                            {submittalsSummary?.submittals_summary[`${course.course}`]
                              ? `${
                                  submittalsSummary?.submittals_summary[
                                    `${course.course}`
                                  ]
                                }`
                              : ` ${0}`}
                          </b>{" "}
                          out of
                          <b>
                            {" "}
                            {`${
                                submittalsSummary?.assigned_documents_summary?.[course.course] ?? 0
                                ? submittalsSummary?.assigned_documents_summary[
                                `${course.course}` 
                              ]: 0
                            }`}
                          </b>{" "}
                          documents has been submitted in this course.
                        </small>
                      </div>
                      
                    </div>
                       
                  );
                })
              )}
            </div>
          ) : (
            <div className={styles.container}>
              {filteredData.length > 0 ? (
                filteredData?.map((faculty, index) => {
                  const isSelected =
                    email.length <= 0 || faculty.email !== email ? "" : email;
                  return (
                    <div
                      key={index}
                      className={`${styles.card} ${
                        isSelected ? styles.selectedCard : ""
                      }`}
                    >
                      <h3
                        className={styles?.name}
                      >{`${faculty.lastname?.toUpperCase()}, ${faculty.firstname.toUpperCase()}`}</h3>
                      <p className={styles.description}>
                        <b>Email:</b> {faculty?.email}
                      </p>
                      <p className={styles.description}>
                        <b>Position:</b> Faculty Member
                      </p>
                      <button
                        className={styles.detailsButton}
                        onClick={() => handleViewDocuments(faculty)}
                      >
                        {getButtonLabel(faculty)}
                      </button>
                    </div>
                  );
                })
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
