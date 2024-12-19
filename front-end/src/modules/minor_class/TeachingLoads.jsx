import React from "react"; // -- DO NOT REMOVE --
import styles from "../styles/SubmittedRequirements.module.css";
import SetDocumentCSS from "../styles/SetDocuments.module.css";
import NoRecordsFound from "../hooks/useNoRecordsFound";
import { useFetchTeachingLoads } from "../hooks/teaching-loads/useFetchTeachingLoads";
import UseLoading from "../hooks/useLoading";

const TeachingLoads = ({ teachingLoads, onViewDocuments, selectedCourses }) => {

  const {
    submittalsSummary,
    submittalsSummaryLoading,
  } = useFetchTeachingLoads();

  return (
    <div className={styles.container}>
      {teachingLoads.length <= 0 ? (
        <NoRecordsFound />
      ) : (
        <table id={SetDocumentCSS['tabular-design']}>
          <thead>
            <tr>
              <th>Program</th>
              <th>Course</th>
              <th>Units <small>(Laboratory)</small></th>
              <th>Units <small>(Lecture)</small></th>
              <th>Description</th>
              <th>Documents Submitted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {teachingLoads.map((course, index) => {
              const isSelected =
                selectedCourses.length <= 0 || selectedCourses !== course.course
                  ? ""
                  : selectedCourses;

              return (
                <tr
                  className={isSelected ? styles.selectedRow : "" }
                  key={index}
                >
                  <td className={styles.name}>{course.users?.program}</td>
                  <td className={styles.name}>{course.course}</td>
                  <td className={styles.name}>{course.users?.units_laboratory}</td>
                  <td className={styles.name}>{course.users?.units_lecture}</td>
                  <td className={styles.description}>{course.course_description}</td>
                  <td className={styles.documentsStatus}>
                    {submittalsSummaryLoading ? (
                      <UseLoading marginTop={10} height={20} width={20} />
                    ) : (
                      <small>
                        <b>
                          {
                            submittalsSummary.submittals_summary[`${course.course}`]
                              ? `${submittalsSummary.submittals_summary[`${course.course}`]}`
                              : `0`
                          }
                        </b>{" "}
                        out of
                        {" "}<b>
                          {
                            submittalsSummary?.assigned_documents_summary?.[course.course] ?? 0
                              ? submittalsSummary?.assigned_documents_summary[`${course.course}`]
                              : 0
                          }
                        </b>{" "}
                        documents have been submitted in this course.
                      </small>
                    )}
                  </td>
                  <td className={styles.actions}>
                    <button
                     className={`${styles.row} ${styles.detailsButton}`}
                      onClick={() => onViewDocuments(course.course)}
                    >
                      View Documents
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TeachingLoads;
