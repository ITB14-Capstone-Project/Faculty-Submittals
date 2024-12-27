import React from "react"; // -- DO NOT REMOVE --
import styles from "../styles/SubmittedRequirements.module.css";
import SetDocumentCSS from "../styles/SetDocuments.module.css";
import NoRecordsFound from "../hooks/useNoRecordsFound";
import { useFetchTeachingLoads } from "../hooks/teaching-loads/useFetchTeachingLoads";
import UseLoading from "../hooks/useLoading";
import { FaFlask, FaChalkboardTeacher } from 'react-icons/fa'; 

const TeachingLoads = ({ teachingLoads, onViewDocuments, selectedCourses }) => {

 const filteredComSciData = teachingLoads.filter((val)=>String(val.users?.program) === 'computer_science')

 const filteredITData = teachingLoads.filter((val)=>String(val.users?.program[0]) === 'information_technology')
 
  const {
    submittalsSummary,
    submittalsSummaryLoading,
  } = useFetchTeachingLoads();

  return (
    <div className={styles.container}>
      {teachingLoads.length <= 0 ? (
        <NoRecordsFound />
      ) : (
        <>

      <div className={SetDocumentCSS["teaching-loads"]}>
      <h1 className={SetDocumentCSS["header-units"]}>Available Units</h1>
        <div className={SetDocumentCSS["teaching-load"]}>
          <span className={SetDocumentCSS["icon-laboratory"]} aria-hidden="true"></span>
          <label htmlFor="laboratory" className={SetDocumentCSS["label"]}>
          <FaFlask />
            <strong>Laboratory:</strong> 
            <span className={SetDocumentCSS["units"]}>
              {teachingLoads?.[0]?.users?.units_laboratory ?? "N/A"} units
            </span>
          </label>
        </div>
        <div className={SetDocumentCSS["teaching-load"]}>
          <span className={SetDocumentCSS["icon-lecture"]} aria-hidden="true"></span>
          <label htmlFor="lecture" className={SetDocumentCSS["label"]}>
          <FaChalkboardTeacher />
            <strong>Lecture:</strong> 
            <span className={SetDocumentCSS["units"]}>
              {teachingLoads?.[0]?.users?.units_lecture ?? "N/A"} units
            </span>
          </label>
        </div>
      </div>


        <table id={SetDocumentCSS['tabular-design']}>
          <thead>
            <tr>
              <th>Program</th>
              <th>Units (Laboratory)</th>
              <th>Units (Lecture)</th>
              <th>Course</th>
              <th>Description</th>
              <th>Documents Submitted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>

            {(filteredITData.length === 0) && (
              <tr>
                <td className={styles.name}><strong><i>Information Technology</i></strong></td>
                <td colSpan={6} > No records found.</td>
              </tr>
            ) }

            {filteredITData.map((course, index) => {
              const isSelected =
                selectedCourses.length <= 0 || selectedCourses !== course.course
                  ? ""
                  : selectedCourses;

              return (
                <tr
                  className={isSelected ? styles.selectedRow : "" }
                  key={index}
                >
                  <td className={styles.name}><strong><i>Information Technology</i></strong></td>
                  <td className={styles.name}><strong>{course.courses?.units_laboratory}</strong> units</td>
                  <td className={styles.name}><strong>{course.courses?.units_lecture}</strong> units</td>
                  <td className={styles.name}>{course.course}</td>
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


        <table id={SetDocumentCSS['tabular-design']}>
          <thead>
            <tr>
              <th>Program</th>
              <th>Units (Laboratory)</th>
              <th>Units (Lecture)</th>
              <th>Course</th>
              <th>Description</th>
              <th>Documents Submitted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>

            {(filteredComSciData.length === 0) && (
              <tr>
                <td colSpan="7" > No records found.</td>
              </tr>
            ) }
            
            {filteredComSciData.map((course, index) => {
              const isSelected =
                selectedCourses.length <= 0 || selectedCourses !== course.course
                  ? ""
                  : selectedCourses;

              return (
                <tr
                  className={isSelected ? styles.selectedRow : "" }
                  key={index}
                >
                  <td className={styles.name}><strong><i>Computer Science</i></strong></td>
                  <td className={styles.name}><strong>{course.courses?.units_laboratory}</strong> units</td>
                  <td className={styles.name}><strong>{course.courses?.units_lecture}</strong> units</td>
                  <td className={styles.name}>{course.course}</td>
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
        
        </>
      )}
    </div>
  );
};

export default TeachingLoads;
