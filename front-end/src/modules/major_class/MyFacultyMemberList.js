import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import MyFacultyMemberListCSS from "../styles/MyFacultyMemberList.module.css";
import UseLoading from "../hooks/useLoading";

const MyFacultyMemberList = () => {
  const [showFile, setShowFile] = useState(false);
  const [imageToShow, setimageToShow] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [comment, setComment] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleFilteredDocument = [].filter(
    (value) =>
      value.facultyId === Number(localStorage.getItem("FacultMemberList"))
  );

  const handleImageShow = (imagePath) => {
    setimageToShow(imagePath);
    setShowFile(true);
  };

  const handleCloseImageShow = () => {
    setShowFile(false);
  };
  const handleOpenModal = (index) => {
    setSelectedIndex(index);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleApproved = async (index) => {};

  const handleSubmitComment = async () => {
    if (!comment) {
      alert("Please input a comment first!");
      return;
    }

    const confirmMessage = window.confirm(
      "Are you sure you want to request a resubmission?"
    );

    if (confirmMessage) {
      if (true) {
        setComment("");
        handleCloseModal();
      }
    }
  };

  // if (loading) return <UseLoading />;

  return (
    <div className={MyFacultyMemberListCSS["faculty-member-list"]}>
      <div className={MyFacultyMemberListCSS["faculty-member-list-header"]}>
        <h1>{handleFilteredDocument.map((value) => value.facultyName)}</h1>
      </div>
      <div id={MyFacultyMemberListCSS["MyFacultyMemberlist-table-container"]}>
        <div>
          <table id={MyFacultyMemberListCSS["MyFacultyMemberlist-table"]}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Document</th>
                <th>Remarks</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {handleFilteredDocument.map((document, index) => (
                <tr key={index}>
                  <td>{document.id}</td>
                  <td>
                    <span
                      className={
                        document.file
                          ? MyFacultyMemberListCSS["has-attach"]
                          : MyFacultyMemberListCSS["no-attach"]
                      }
                    >
                      {document.document ? (
                        <div
                          id={MyFacultyMemberListCSS["button-image"]}
                          onClick={() => handleImageShow(document.document)}
                        >
                          View File
                        </div>
                      ) : (
                        <i>No Attach File</i>
                      )}
                    </span>
                  </td>
                  <td>
                    {" "}
                    <i>{document.remarks}</i>{" "}
                  </td>
                  <td>
                    {document.remarks === "not yet submitted" ||
                    document.remarks === "Resubmission" ||
                    document.remarks === "submitted" ? (
                      <>
                        <button
                          className={MyFacultyMemberListCSS["approve-document"]}
                          onClick={() => {
                            const confirmMessage = window.confirm(
                              "Are you sure you want to approve the file?"
                            );
                            if (confirmMessage) {
                              handleApproved(document.id);
                            }
                          }}
                        >
                          Approve Document
                        </button>

                        {document.remarks === "Resubmission" ? (
                          ""
                        ) : (
                          <button
                            className={
                              MyFacultyMemberListCSS["request-resubmission"]
                            }
                            onClick={() => handleOpenModal(document.id)}
                          >
                            Request Resubmission
                          </button>
                        )}
                      </>
                    ) : (
                      <FaCheckCircle
                        style={{ color: "rgb(0, 147, 64)", fontSize: "1.6rem" }}
                      />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {showModal && (
          <div className={MyFacultyMemberListCSS["faculty-member-list-modal"]}>
            <div
              className={
                MyFacultyMemberListCSS["faculty-member-list-modal-content"]
              }
            >
              <span
                className={MyFacultyMemberListCSS["faculty-member-list-close"]}
                onClick={handleCloseModal}
              >
                &times;
              </span>
              <h2>Reason for Resubmission</h2>
              <textarea
                className={
                  MyFacultyMemberListCSS["faculty-member-list-modal-text-area"]
                }
                placeholder="Add your reason here..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />

              <button
                className={
                  MyFacultyMemberListCSS[
                    "faculty-member-list-reject-document-modal"
                  ]
                }
                onClick={handleSubmitComment}
              >
                Resubmit
              </button>
            </div>
          </div>
        )}

        {showFile && (
          <div id={MyFacultyMemberListCSS["viewImage"]}>
            <div className={MyFacultyMemberListCSS["view-Image-modal-content"]}>
              <span
                className={MyFacultyMemberListCSS["view-image-close"]}
                onClick={handleCloseImageShow}
              >
                &times;
              </span>
              <iframe
                title="pdf-show"
                className={MyFacultyMemberListCSS["pdf-show"]}
                src={`http://127.0.0.1:8000/Storage/${imageToShow}`}
              />
            </div>
          </div>
        )}

        <Link to="/admin/submitted-requirements">
          <button
            id={MyFacultyMemberListCSS["MyFacultyMemberList-back-button"]}
          >
            <FaArrowLeft /> Back
          </button>
        </Link>
      </div>
    </div>
  );
};

export default MyFacultyMemberList;
