import React from 'react' //!! DO NOT REMOVE !!
import styles from "../styles/SubmittedRequirements.module.css";

const useNoRecordsFound = () => {
  return (
    <div
      className={styles.container}
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "50px",
      }}
    >
      No Records Found.
    </div>
  );
};

export default useNoRecordsFound;
