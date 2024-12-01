import React, { useState, useEffect, useContext } from "react"; // -- DO NOT REMOVE --
import styles from "../styles/SubmittedRequirements.module.css";
import NoRecordsFound from "../hooks/useNoRecordsFound";
import { useFetchTeachingLoads } from "../hooks/teaching-loads/useFetchTeachingLoads";
import UseLoading from "../hooks/useLoading";
// import { AuthContext } from "./Faculty_UI";

const TeachingLoads = ({ teachingLoads, onViewDocuments, selectedCourses }) => {

  // const { id } = useContext(AuthContext)

  const {
    submittalsSummary,
    submittalsSummaryLoading,
    submittalsSummaryError,
  } = useFetchTeachingLoads();

  return (
    <div className={styles.container}>
      {teachingLoads.length <= 0 ? (
        <NoRecordsFound />
      ) : (
        teachingLoads.map((course, index) => {
          const isSelected =
            selectedCourses.length <= 0 || selectedCourses !== course.course
              ? ""
              : selectedCourses;
          return (
            <div
              key={index}
              className={`${styles.card} ${
                isSelected ? styles.selectedCard : ""
              }`}
            >
              <h3 className={styles.name}>{course.course}</h3>
              <p className={styles.description}>{course.course_description}</p>
              <button
                className={styles.detailsButton}
                onClick={() => onViewDocuments(course.course)}
              >
                View Documents
              </button>
              {submittalsSummaryLoading ? (
                <UseLoading marginTop={10} height={20} width={20} />
              ) : (
                <div style={{ marginTop: "10px" }}>
                  <small>
                    <b>
                      {" "}
                      {submittalsSummary.submittals_summary[`${course.course}`]
                        ? `${
                            submittalsSummary.filter().submittals_summary[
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
              )}
            </div>
          );
        })
      )}
    </div>
  );
};

export default TeachingLoads;
