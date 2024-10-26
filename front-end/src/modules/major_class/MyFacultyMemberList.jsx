import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import MyFacultyMemberListCSS from "../styles/MyFacultyMemberList.module.css";
import { useFetchSubmittals } from "../hooks/submittals/useFetchSubmittals";
import { useApproveSubmittals } from "../hooks/submittals/useApproveSubmittals";
import { useResubmitSubmittals } from "../hooks/submittals/useResubmitSubmittals";
import Loading from "../hooks/useLoading"
import { useSearchBar } from "../hooks/useSearchBar";

const MyFacultyMemberList = () => {
  
  const [showFile, setShowFile] = useState(false);
  const [imageToShow, setImageToShow] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [comment, setComment] = useState("");
  const [selectedDocumentId, setSelectedDocumentId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const { getFilteredData } = useSearchBar();

  const navigate = useNavigate();
  const location = useLocation();
  const { course, id } = location.state || {};

  const { submittals, submittalsLoading, submittalsError } = useFetchSubmittals();
  const { approveSubmittals, approve_loading, approve_error } = useApproveSubmittals();
  const { resubmitSubmittals, resubmit_loading, resubmit_error } = useResubmitSubmittals();

  const handleFilteredDocument = submittals?.filter((document) =>
    document.course_code?.includes(course?.course) && document.user_id === id
  );

  const filteredDocuments = getFilteredData(searchTerm, handleFilteredDocument)

  const handleImageShow = (imagePath) => {
    setImageToShow(imagePath);
    setShowFile(true);
  };

  const handleCloseImageShow = () => setShowFile(false);

  const handleOpenModal = (id) => {
    setSelectedDocumentId(id);
    setShowModal(true);
  };

  const handleCloseModal = () => setShowModal(false);

  const handleApproved = (id) => {
    approveSubmittals(id);  
    navigate(0)
  };

  const handleSubmitComment = () => {
    if (!comment) {
      alert("Please input a comment first!");
      return;
    }

    const confirmMessage = window.confirm("Are you sure you want to request a resubmission?");
    if (confirmMessage) {
      resubmitSubmittals(selectedDocumentId, comment);
      setComment("");
      handleCloseModal();
      navigate(0)
    }
  };

  if (submittalsLoading || approve_loading || resubmit_loading)
    return <Loading/>;

  if (submittalsError || approve_error || resubmit_error)
    return <p>Error loading documents</p>;

  return (
    <div className={MyFacultyMemberListCSS["faculty-member-list"]}>
      <div className={MyFacultyMemberListCSS["searchHeader"]}>
        <h1>Faculty Submittals {<i>({course?.course})</i>}</h1>
        <input
          type="text"
          placeholder="Search..."
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <Link to="/admin/submitted-requirements" style={{ textDecoration: "none" }}>
        <button id={MyFacultyMemberListCSS["MyFacultyMemberList-back-button"]}>
          <FaArrowLeft /> Back
        </button>
      </Link>

      <div id={MyFacultyMemberListCSS["MyFacultyMemberlist-table-container"]}>
        <table id={MyFacultyMemberListCSS["MyFacultyMemberlist-table"]}>
          <thead>
            <tr>
              <th>ID</th>
              <th>File Name</th>
              <th>Preview File</th>
              <th>Remarks</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredDocuments?.map((document, index) => (
              <tr key={index}>
                <td>{document.id}</td>
                <td>{document.document_name}</td>
                <td>
                  <span
                    className={
                      document.document_name
                        ? MyFacultyMemberListCSS["has-attach"]
                        : MyFacultyMemberListCSS["no-attach"]
                    }
                  >
                    {document.document_name ? (
                      <div
                        id={MyFacultyMemberListCSS["button-image"]}
                        onClick={() => handleImageShow(document.document_path)}
                      >
                        View File
                      </div>
                    ) : (
                      <i>No Attached File</i>
                    )}
                  </span>
                </td>
                <td><i>{document.status}</i></td>
                <td>
                  {["submitted"].includes(document.status) ? (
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
                      {document.status !== "resubmission" && (
                        <button
                          className={MyFacultyMemberListCSS["request-resubmission"]}
                          onClick={() => handleOpenModal(document.id)}
                        >
                          Request Resubmission
                        </button>
                      )}
                    </>
                  ) : (
                    <FaCheckCircle style={{ color: "rgb(0, 147, 64)", fontSize: "1.6rem" }} />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {showModal && (
          <div className={MyFacultyMemberListCSS["faculty-member-list-modal"]}>
            <div className={MyFacultyMemberListCSS["faculty-member-list-modal-content"]}>
              <span
                className={MyFacultyMemberListCSS["faculty-member-list-close"]}
                onClick={handleCloseModal}
              >
                &times;
              </span>
              <h2>Reason for Resubmission</h2>
              <textarea
                className={MyFacultyMemberListCSS["faculty-member-list-modal-text-area"]}
                placeholder="Add your reason here..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
              <button
                className={MyFacultyMemberListCSS["faculty-member-list-reject-document-modal"]}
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
                src={`http://127.0.0.1:8000/storage/${imageToShow}`}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyFacultyMemberList;
