import React from 'react';
import ProgressBarCSS from '../styles/ProgressBar.module.css'; 

const ProgressBar = ({ percentage = 0 }) => {
  return (
    <div className={ProgressBarCSS['progress-bar-container']}>
      {/* <h1>Progress of Overall Submitted Documents </h1> */}
      <div className={ProgressBarCSS["progress"]}>
        <div
          className={ProgressBarCSS["progress-bar"]}
          role="progressbar"
          style={{ width: `${percentage}%` }}
          aria-valuenow={percentage}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          {`${percentage.toFixed(0)}%`}
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
