import React from "react";
import MyCoursesCSS from "../styles/MyCourses.module.css";
import { FaExclamationCircle } from "react-icons/fa";

function OtherSubmittals() {
  return (
    <div className={MyCoursesCSS["course-list"]}>
      <div className={MyCoursesCSS["course-document-cards"]}>
        <div className={MyCoursesCSS["document-card"]}>
          <div className={MyCoursesCSS["top-card"]}>
            <div className={MyCoursesCSS["top-left-card"]}>
              <h1>OBTLP</h1>
              <p>Outcome-Based Teaching Learning Plan</p>
              <p>
                <span>
                  <b>Acceptable File Format: </b>
                </span>
                pdf
              </p>
              <p>
                <span>
                  <b>Due Date: </b>
                </span>
                December 22, 2024
              </p>

              <p>
                <span>
                  <strong>Limit Size: </strong>
                </span>
                <strong>(</strong> 50MB <strong>)</strong>
              </p>
            </div>
            <div className={MyCoursesCSS["top-right-card"]}>
              <FaExclamationCircle className={MyCoursesCSS["danger"]} />
            </div>
          </div>

          <div className={MyCoursesCSS["mid-card"]}>
            <div className={MyCoursesCSS["mid-card-container"]}>
              <input
                type="file"
                //   onChange={(e) => handleFileChange(e, document.id)}
                required
              />
            </div>
            <button
              //   key={document.id}
              className={MyCoursesCSS["submit-file-button"]}
              //   onClick={() => handleSubmit(document.id)}
              //   disabled={loadingDocumentId === document.id}
            >
              Submit
            </button>
          </div>

          <div className={MyCoursesCSS["bottom-card"]}>
            <h4>
              <span>Assigned By:</span> Pelagio, Lander
            </h4>
            <p>
              <span>Posted Date:</span> December 22, 2024
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OtherSubmittals;
