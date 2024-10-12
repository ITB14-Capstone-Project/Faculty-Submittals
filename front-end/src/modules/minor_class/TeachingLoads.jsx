import React from 'react' // -- DO NOT REMOVE --
import styles from "../styles/SubmittedRequirements.module.css";

const TeachingLoads = ({ teachingLoads, onViewDocuments }) => {
  return (
    <div className={styles.container}>
      {teachingLoads.length > 0 ? (
        teachingLoads.map((course, index) => (
          <div key={index} className={styles.card}>
            <h3 className={styles.name}>{course.course}</h3>
            <p className={styles.description}>{course.course_description}</p>
            <button
              className={styles.detailsButton}
              onClick={() => onViewDocuments(course.course)}
            >
              View Documents
            </button>
          </div>
        ))
      ) : (
        <p>No Records Found.</p>
      )}
    </div>
  );
};

export default TeachingLoads;
