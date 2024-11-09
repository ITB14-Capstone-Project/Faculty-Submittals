import React, { useState , useEffect } from 'react'; // -- DO NOT REMOVE --
import styles from "../styles/SubmittedRequirements.module.css";
import NoRecordsFound from '../hooks/useNoRecordsFound';

const TeachingLoads = ({ teachingLoads, onViewDocuments , selectedCourses}) => {

  return (
    <div className={styles.container}>
      {teachingLoads.length <= 0 ? <NoRecordsFound /> : (
        teachingLoads.map((course, index) => {
          const isSelected =  selectedCourses.length <= 0 || selectedCourses !== course.course ? '' : selectedCourses; 
          return (
            <div
              key={index}
              className={`${styles.card} ${isSelected ? styles.selectedCard : ''}`}
            >
              <h3 className={styles.name}>{course.course}</h3>
              <p className={styles.description}>{course.course_description}</p>
              <button
                className={styles.detailsButton}
                onClick={()=>onViewDocuments(course.course)}
              >
                View Documents
              </button>
            </div>
          );
        })
      )}
    </div>
  );
};

export default TeachingLoads;
