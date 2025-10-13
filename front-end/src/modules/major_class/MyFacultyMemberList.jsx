import React, { useContext, useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaArrowLeft, FaCheckCircle, FaGraduationCap, FaChalkboardTeacher } from "react-icons/fa";
import MyFacultyMemberListCSS from "../styles/MyFacultyMemberList.module.css";
import HeaderCSS from "../styles/Header.module.css";
import { useFetchSubmittals } from "../hooks/submittals/useFetchSubmittals";
import { useApproveSubmittals } from "../hooks/submittals/useApproveSubmittals";
import { useResubmitSubmittals } from "../hooks/submittals/useResubmitSubmittals";
import Loading from "../hooks/useLoading";
import { useSearchBar } from "../hooks/useSearchBar";
import { AuthContext } from "./Admin_UI";
import { useConfirmation } from "../hooks/useConfirmation";

import { ToastContainer } from "react-toastify";
import { useToastMessage } from "../hooks/useToastMessage";
import { useAssignedTeachingLoads } from "../hooks/teaching-loads/useAssignedTeachingLoads";


const MyFacultyMemberList = () => {

  const { showApproveConfirmation, showResubmitConfirmation }= useConfirmation()
  const { notify } = useToastMessage()

  const { fullname, role } = useContext(AuthContext) || {};
  const [showFile, setShowFile] = useState(false);
  const [imageToShow, setImageToShow] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [comment, setComment] = useState("");
  const [selectedDocumentId, setSelectedDocumentId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const { getFilteredData } = useSearchBar();

  const location = useLocation();
  const { course, id, document, email = []} = location.state || {};

  const { submittals, submittalsLoading, submittalsError, refetchSubmittals } = useFetchSubmittals();
  const { assignedPerFaculty, refetchAssignedTeachingLoadPerFaculty } = useAssignedTeachingLoads(email?.email)
  const { approveSubmittals, approve_error } = useApproveSubmittals();
  const { resubmitSubmittals, resubmit_error } = useResubmitSubmittals();

  const handleFilteredDocument = document ? submittals?.filter((document) =>
    document.course_code?.includes(course?.course) && document.user_id === id) 
    : assignedPerFaculty.filter((id)=> id.user_id === email?.id)


  const filteredDocuments = getFilteredData(searchTerm, handleFilteredDocument);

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

  const handleApproved = async (id) => {
    const confirmMessage = await showApproveConfirmation();
    if (confirmMessage) {
      await approveSubmittals(fullname, id);

      refetchSubmittals(); 
      refetchAssignedTeachingLoadPerFaculty()
    }
  };

  const handleSubmitComment = async () => {
    if (!comment) {
      notify('info',"Please input a comment first");
      return;
    }
   
    const confirmMessage = await showResubmitConfirmation();
    if (confirmMessage) {
      await resubmitSubmittals(selectedDocumentId, comment);
      refetchSubmittals();
      setComment("");
      handleCloseModal();
    }
  };


  if (submittalsLoading) return <Loading />;

  if (submittalsError || approve_error || resubmit_error) return <p>Error loading documents</p>;

  return (
    <div className={MyFacultyMemberListCSS["faculty-member-list"]}>
      <div className={MyFacultyMemberListCSS["searchHeader"]}>
      <h1>Faculty Submitted 
        { handleFilteredDocument.some(val => val.user_id === id) 
          && <i className={HeaderCSS['text-capitalize']}> ({`${handleFilteredDocument.find(val => val.user_id === id)?.user.lastname }, ${handleFilteredDocument.find(val => val.user_id === id)?.user.firstname} - ${handleFilteredDocument.find(val => val.user_id === id)?.course_code}`})</i>
        }
      </h1>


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
              <th>File Name</th>
              <th>Preview File</th>
              <th>Status</th>
              {(role !== 'admin_secretary') && ( <th>Action</th> )}
            </tr>
          </thead>
          { filteredDocuments.length === 0 && <td colSpan={4}> No Records Found! </td> }
          <tbody>
          {(document?.length > 0
              ? filteredDocuments.filter(val => val.document_name === document)
              : email?.length > 0
              ? assignedPerFaculty
              : filteredDocuments
            )
              .map((docx, index) => (
                <tr key={index}>
                  <td>{docx.document_name}</td>
                  <td>
                    <span
                      className={
                        docx.document_name
                          ? MyFacultyMemberListCSS["has-attach"]
                          : MyFacultyMemberListCSS["no-attach"]
                      }
                    >
                      {docx.document_name ? (
                        <div
                          id={MyFacultyMemberListCSS["button-image"]}
                          onClick={() => handleImageShow(document ? docx.document_path : docx.submittals.map(val=>val.document_path)[0])}
                        >
                          View File
                        </div>
                      ) : (
                        <i>No Attached File</i>
                      )}
                    </span>
                  </td>
                  <td>
                    <i>{document ? docx.status : docx.submittals.map(val=>val.status)[0]}</i>
                  </td>
                  {(role !== 'admin_secretary') && (
                  <td>
                    {["submitted"].includes(document ? docx.status : docx.submittals.map(val=>val.status)[0]) ? (
                      <>
                        <button
                          className={MyFacultyMemberListCSS["approve-document"]}
                          onClick={() => handleApproved(docx.id)}
                        >
                          Approve Document
                        </button>
                        {docx.status !== "resubmission" && (
                          <button
                            className={MyFacultyMemberListCSS["request-resubmission"]}
                            onClick={() => handleOpenModal(docx.id)}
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
                  )}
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
                src={`https://docs.google.com/gview?url=${encodeURIComponent(
                  `${import.meta.env.VITE_APP_BACKEND_URL}/storage/${imageToShow}`
                )}&embedded=true`}
              />
            </div>
          </div>
        )}
      </div>
      <ToastContainer/>
    </div>
  );
};

export default MyFacultyMemberList;
