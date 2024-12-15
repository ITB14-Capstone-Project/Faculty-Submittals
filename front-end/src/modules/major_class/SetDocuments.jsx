import React, { useState, useEffect, useContext } from "react";
import styles from "../styles/SetDocuments.module.css";
import mayCSS from "../styles/ManageAcademicYear.module.css";
import manageUserCSS from "../styles/ManageUser.module.css";
import { IoSearch, IoClose } from "react-icons/io5";
import { FaPlus } from "react-icons/fa";
import MultiSelect from "multiselect-react-dropdown";
import { useSearchBar } from "../hooks/useSearchBar";
import UseLoading from "../hooks/useLoading";
import { AuthContext } from "./Admin_UI";
import { useCreateDocument } from "../hooks/documents/useCreateDocument";
import { useFetchDocuments } from "../hooks/documents/useFetchDocuments";
import useToggleRecords from "../hooks/useToggleRecords";
import { useFetchTeachingLoads } from "../hooks/teaching-loads/useFetchTeachingLoads";
import { useCreateSetDocument } from "../hooks/set-documents/useCreateSetDocument";
import { useFormatDate } from "../hooks/useFormatDate";

import { useToastMessage } from "../hooks/useToastMessage";
import { useConfirmation } from "../hooks/useConfirmation";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; 
import { useUpdateDocument } from "../hooks/documents/useUpdateDocument";
import { useDeleteDocument } from "../hooks/documents/useDeleteDocument";
import { useFetchFacultyMembers } from "../hooks/users/useFetchFacultyMembers";

const SetDocuments = () => {
  const { formatDate } = useFormatDate();
const { showDeleteDocument, showAssignToAllCourses, showAssignToAllFaculty } = useConfirmation();
const { notify } = useToastMessage();

const { id, fullname, currentAcademicYear, role } = useContext(AuthContext) || {};

const { createDocument, documentLoading, documentSuccess, documentError, setdocumentSuccess, setDocumentError } = useCreateDocument();
const { documents, fetchDocumentsLoading, refetchDocuments } = useFetchDocuments();
const { visibleRecords, handleToggleRecords, showAllRecords } = useToggleRecords();

const { facultyMembers, fetchFacultyMembersLoading } = useFetchFacultyMembers();
const { teachingLoads, teachingLoadsLoading } = useFetchTeachingLoads();

const { createSetDocument, createSetDocumentLoading } = useCreateSetDocument();
const { updateDocument, UpdateDocumentSuccess, setUpdateDocumentSuccess, UpdateDocumentError, setUpdateDocumentError } = useUpdateDocument();
const { deleteDocument, deleteDocumentSuccess, setdeleteDocumentSuccess } = useDeleteDocument();

const [isAddLoad, setAddLoad] = useState(false);
const [isSpecificCourse, setisSpecificCourse] = useState(false);
const [isSpecificFaculty, setisSpecificFaculty] = useState(false);

const [isEditDocument, setisEditDocuments] = useState(false);

const [multipleCourses, setMultipleCourses] = useState([]);
const [multipleFaculty, setMultipleFaculty] = useState([]);

const [multipleAllCourses, setmultipleAllCourses] = useState([]);
const [multipleAllFaculty, setmultipleAllFaculty] = useState([]);

const [inputs, setInputs] = useState({
  document_name: "",
  document_description: "",
  due_date: "",
  file_format: [],
});

const [editDocumentContainer, seteditDocumentContainer] = useState({
  id: "",
  document_name: "",
  document_description: "",
  due_date: "",
  file_format: [],
});

const [searchTerm, setSearchTerm] = useState("");
const [selectedIds, setSelectedIds] = useState([]);
const [selectedDocs, setSelectedDocs] = useState([]);

const [isClicked, setIsClicked] = useState(false);
const { getFilteredData } = useSearchBar();
const [filteredRecords, setFilteredRecords] = useState([]);

const currentDate = new Date();
const formattedDate = currentDate.toISOString().split("T")[0];

const handleInputChange = (e) => {
  const { name, value } = e.target;
  setInputs((prevState) => ({ ...prevState, [name]: value }));
};

const handleEditInputChange = (e) => {
  const { name, value } = e.target;
  seteditDocumentContainer((prevState) => ({ ...prevState, [name]: value }));
};

const handleAddLoad = () => {
  setAddLoad(true);
};

useEffect(() => {
  if (!fetchDocumentsLoading) setFilteredRecords(getFilteredData(searchTerm, documents));

  if (documentSuccess) {
    notify('success', documentSuccess);
    setdocumentSuccess(null);
  } else if (documentError) {
    notify('error', documentError);
    setDocumentError(null);
  } else if (UpdateDocumentSuccess) {
    notify('success', UpdateDocumentSuccess);
    setUpdateDocumentSuccess(null);
    setTimeout(async () => await refetchDocuments(), 5000);
  } else if (UpdateDocumentError) {
    notify('error', UpdateDocumentError);

    setUpdateDocumentError(null);
    setTimeout(async () => await refetchDocuments(), 5000);
  } else if (deleteDocumentSuccess) {
    setdeleteDocumentSuccess(null);
    setTimeout(async () => await refetchDocuments(), 100);
  }

  if (multipleAllCourses.length > 0 && selectedDocs.length > 0) {

    handleAssignToAllCourses();
  }else if (multipleAllFaculty.length > 0 && selectedDocs.length > 0) {
      handleAssignToAllFaculty();
    }
  
}, [
  searchTerm, documents, documentSuccess, documentError, UpdateDocumentSuccess,
  setUpdateDocumentSuccess, UpdateDocumentError, setUpdateDocumentError,
  deleteDocumentSuccess, setdeleteDocumentSuccess,
  multipleAllFaculty, multipleAllCourses,
  selectedDocs
]);

const handleSubmitTeacherLoad = async () => {
  const data = {
    user_id: id,
    document_name: inputs.document_name,
    document_description: inputs.document_description,
    file_format: inputs.file_format.join(", "),
    due_date: inputs.due_date,
    created_by: fullname,
    created_date: formattedDate,
  };

  const created = await createDocument(data);

  if (created) {
    setAddLoad(false);
    setInputs({
      document_name: "",
      document_description: "",
      due_date: "",
      file_format: [],
    });

    setTimeout(() => {
      refetchDocuments();
    }, 5000);
  }
};

const handleExitCreateDocument = () => {
  setAddLoad(false);

  setInputs({
    document_name: "",
    document_description: "",
    due_date: "",
    file_format: [],
  });
};

const handleAssignSpecificCourse = async () => {
  setIsClicked(true);

  await Promise.all(
    selectedDocs.map(async (doc) => {
      await Promise.all(
        multipleCourses.map(async (course) => {
          const data = {
            user_id: course.user_id,
            teaching_loads_id: course.id,
            course: course.course,
            document_name: doc.document_name,
            document_description: doc.document_description,
            file_format: doc.file_format,
            due_date: doc.due_date,
            assigned_by: fullname,
            assigned_date: formattedDate,

            start_year: currentAcademicYear?.start_year,
            end_year: currentAcademicYear?.end_year,
            semester: currentAcademicYear?.semester,
          };

          await createSetDocument(data);
        })
      );
    })
  );

  setSelectedDocs([]);
  setSelectedIds([]);
  setMultipleCourses([]);
  setisSpecificCourse(false);
};

const handleAssignSpecificFaculty = async () => {
  setIsClicked(true);

  await Promise.all(
    selectedDocs.map(async (doc) => {
      await Promise.all(
        multipleFaculty.map(async (faculty) => {
          const data = {
            user_id: faculty.id,
            document_name: doc.document_name,
            document_description: doc.document_description,
            file_format: doc.file_format,
            due_date: doc.due_date,
            assigned_by: fullname,
            assigned_date: formattedDate,

            semester: currentAcademicYear.semester,
            start_year: currentAcademicYear.start_year,
            end_year: currentAcademicYear.end_year,
          };

          await createSetDocument(data);
        })
      );
    })
  );

  setSelectedDocs([]);
  setSelectedIds([]);
  setMultipleFaculty([]);
  setisSpecificFaculty(false);
};


const handleSelectAllCourses = async () => {
  const confirmMessage = await showAssignToAllCourses(); 

  if (confirmMessage) {
    const selected = filteredRecords.filter((doc) =>
      selectedIds.includes(doc.id)
    );
    setSelectedDocs(selected); 


      setmultipleAllCourses(teachingLoads); 
      handleAssignToAllCourses();

  }
};


const handleSelectAllFaculty = async () => {
  const confirmMessage = await showAssignToAllFaculty(); 

  if (confirmMessage) {
    const selected = filteredRecords.filter((doc) =>
      selectedIds.includes(doc.id)
    );
    setSelectedDocs(selected); 

    if (facultyMembers.length > 0) {
      setmultipleAllFaculty(facultyMembers);  
      handleAssignToAllFaculty(); 
    }
  }
};

const handleAssignToAllFaculty = async () => {
  setIsClicked(true);

  try {
    await Promise.all(
      selectedDocs.map(async (doc) => {
        await Promise.all(
          multipleAllFaculty.map(async (faculty) => {
            const data = {
              user_id: faculty.id,
              document_name: doc.document_name,
              document_description: doc.document_description,
              file_format: doc.file_format,
              due_date: doc.due_date,
              assigned_by: fullname,
              assigned_date: formattedDate,

              semester: currentAcademicYear?.semester,
              start_year: currentAcademicYear?.start_year,
              end_year: currentAcademicYear?.end_year,
            };

            await createSetDocument(data);

          })
        );
      })
    );

    setSelectedDocs([]);
    setSelectedIds([]);
    setmultipleAllFaculty([]);
  } catch (error) {
    console.error('Error while assigning documents to faculty:', error);
  } finally {
    setIsClicked(false);
  }
};

const handleAssignToAllCourses = async () => {
  setIsClicked(true);
  try {
    await Promise.all(
      selectedDocs.map(async (doc) => {
        await Promise.all(
          multipleAllCourses.map(async (course) => {
            const data = {
              teaching_loads_id: course.id,
              user_id: course.user_id,
              course: course.course,
              document_name: doc.document_name,
              document_description: doc.document_description,
              file_format: doc.file_format,
              due_date: doc.due_date,
              assigned_by: fullname,
              assigned_date: formattedDate,

              semester: currentAcademicYear?.semester,
              start_year: currentAcademicYear?.start_year,
              end_year: currentAcademicYear?.end_year,
            };

             await createSetDocument(data);

          })
        );
      })
    );

    setSelectedDocs([]);
    setSelectedIds([]);
    setmultipleAllCourses([]);

  } catch (error) {
    console.error('Error while assigning documents to courses:', error);
  } finally {
    setIsClicked(false);
  }
};

const handleCheckboxChange = (e, id) => {
  const isChecked = e.target.checked;
  setSelectedIds((prev) =>
    isChecked ? [...prev, id] : prev.filter((selectedId) => selectedId !== id)
  );
};

const handleAssigningSpecificCourse = async () => {
  const selected = filteredRecords.filter((doc) =>
    selectedIds.includes(doc.id)
  );
  setSelectedDocs(selected);
  setisSpecificCourse(true);
};

const handleAssigningSpecificFaculty = async () => {
  const selected = filteredRecords.filter((doc) =>
    selectedIds.includes(doc.id)
  );
  setSelectedDocs(selected);
  setisSpecificFaculty(true);
};


  const handleModalDocument = async (documentsData) =>{
    seteditDocumentContainer(documentsData)
    setisEditDocuments(true)
  }

  const handleExitEditingDocument = () =>{

    setisEditDocuments(false)

    seteditDocumentContainer({
      id:"",
      document_name: "",
      document_description: "",
      due_date: "",
      file_format: [],
    })
  }

  const handleUpdateDocument = async () =>{
    const data = {
      user_id: id,  
      document_name: editDocumentContainer.document_name,
      document_description: editDocumentContainer.document_description,
      file_format: editDocumentContainer.file_format.join(", "), 
      due_date: editDocumentContainer.due_date,
      created_by: fullname,  
      created_date: formattedDate,  
    }
    await updateDocument( editDocumentContainer.id, data )

    setisEditDocuments(false)
  }
  const handleDeleteDocument = async (id) =>{
    const confirmDelete = await showDeleteDocument();

    if(confirmDelete){
      await deleteDocument(id)
    }
  }

  
  if (fetchDocumentsLoading || fetchFacultyMembersLoading) return <UseLoading />;

  return (
    <div className={styles["main-content"]}>
      <div className={styles["sub-content"]}>
        <div className={styles["search-container"]}>
          <label htmlFor="search" className={styles["search-label"]}>
            <IoSearch className={styles["search-icon"]} />
            <input
              type="text"
              className={styles["search-bar"]}
              id="search"
              placeholder="Search..."
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </label>
        </div>

      {(role !== 'admin_secretary') && (
          <button onClick={handleAddLoad}>
          <FaPlus id={styles["plus-icon"]} />
          Add New Document
        </button>
      )}
      
      </div>

      {documentLoading || createSetDocumentLoading && (
       <div className={styles.modal}>
            <UseLoading height={50} width={50} />
      </div>
       )}
      <table id={styles["tabular-design"]}>
        <thead>
          <tr>
            <th>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <span>{`Select ${selectedIds.length === 0 ? "" : `(${selectedIds.length})`}`}</span>
                <input
                  type="checkbox"
                  checked={selectedIds.length === filteredRecords.length && filteredRecords.length > 0}
                  onChange={(e) => {
                    const isChecked = e.target.checked;
                    const allIds = filteredRecords.map(doc => doc.id);
                    setSelectedIds(isChecked ? allIds : []);
                  }}
                  style={{ marginLeft: '10px' }} 
                />
              </div>
            </th>
            <th>Document Name</th>
            <th>Document Description</th>
            <th>File Format</th>
            <th>Due Date</th>
            <th>Created By</th>
            <th>Created Date</th>
            {(role !== 'admin_secretary') && ( <th>Action</th> )}
          </tr>
        </thead>
        <tbody>
          {filteredRecords.length > 0 ? (
            filteredRecords
              .slice(0, visibleRecords)
              .map((teachingLoad, index) => (
                <tr key={index}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(teachingLoad.id)}
                      onChange={(e) => handleCheckboxChange(e, teachingLoad.id)}
                    />
                  </td>
                  <td>{teachingLoad.document_name}</td>
                  <td>{teachingLoad.document_description}</td>
                  <td>{teachingLoad.file_format}</td>
                  <td>{formatDate(teachingLoad.due_date)}</td>
                  <td>{teachingLoad.created_by}</td>
                  <td>{formatDate(teachingLoad.created_date)}</td>
                  {(role !== 'admin_secretary') && (
                      <td style={{ display: 'flex', margin: '0', borderBottom: 'none'}}>
                        <button 
                          className={manageUserCSS.button} 
                          onClick={()=>handleModalDocument(teachingLoad)}
                          >Edit
                        </button>

                        <button 
                          className={manageUserCSS.button} 
                          onClick={()=>handleDeleteDocument(teachingLoad.id)}
                          style={{ backgroundColor: '#f44336'}}
                          >Delete
                        </button>
                      </td>
                  )}
                </tr>
              ))
          ) : (
            <tr>
              <td colSpan="8" style={{ textAlign: "center" }}>
                No records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <button
        className={`${styles.button} ${
          selectedIds.length === 0
            ? styles["no-selected"]
            : styles["buttonSpecific"]
        }`}
        onClick={handleAssigningSpecificCourse}
        disabled={selectedIds.length === 0}
      >
        Assign to SPECIFIC Course
      </button>

      <button
   
        className={`${styles.button} ${styles.buttonSpecific} ${
          selectedIds.length === 0
            ? styles["no-selected"]
            : styles["buttonSpecific"]
        }`}
        onClick={handleAssigningSpecificFaculty}
        disabled={selectedIds.length === 0}
      >
        Assign to SPECIFIC Faculty
      </button>
     
      <button
        className={`${styles.button} ${
          selectedIds.length === 0 || teachingLoads.length <= 0
            ? styles["no-selected"]
            : styles["assign-to-faculty"]
        }`}
        onClick={handleSelectAllCourses}
        disabled={selectedIds.length === 0 || teachingLoads.length <= 0 }
      >
        Assign to ALL Courses
      </button>
      
      <button
        className={`${styles.button} ${
          selectedIds.length === 0 || facultyMembers.length <= 0
            ? styles["no-selected"]
            : styles["assign-to-faculty"]
        }`}
        onClick={handleSelectAllFaculty}
        disabled={selectedIds.length === 0 || facultyMembers.length <= 0}
      >
        Assign to ALL Faculty
      </button>

      {filteredRecords.length > 10 && (
        <button
          onClick={() => handleToggleRecords(filteredRecords.length)}
          className={`${mayCSS.seeMoreButton} ${styles.button}`}
        >
          {showAllRecords
            ? "See Less"
            : `See More (${filteredRecords.length - 10})`}
        </button>
      )}

      {isAddLoad && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <IoClose
              className={styles.modalClose}
              onClick={() => handleExitCreateDocument()}
            />
            <h1 className={styles.header}>Adding New Document</h1>

            Document Name:
            <input
              type="text"
              name="document_name"
              onChange={handleInputChange}
              placeholder="e.g., OBLTP"
              className={styles.inputField}
            />

            Document Description:
            <input
              type="text"
              name="document_description"
              onChange={handleInputChange}
              placeholder="e.g., Outcome-Based Learning Plan"
              className={styles.inputField}
            />
           <fieldset className={styles.checkboxGroup}>
              <legend>Select the File Format(s)</legend>
              <div>
                <label>
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      const isChecked = e.target.checked;
                      setInputs((prev) => ({
                        ...prev,
                        file_format: isChecked
                          ? [
                              "pdf", "docx", "xls", "ppt", "txt", "rtf", "odt", 
                              "jpg", "png", "gif", "bmp", "svg", "webp", "ico",
                            ]
                          : []
                      }));
                    }}
                  />
                  Select All
                </label>
              </div>

              <div className={styles.checkboxCategory}>
                <h2 className={styles.categoryHeader}>Document Extensions</h2>
                {["pdf", "docx", "xls", "ppt", "txt", "rtf", "odt"].map((ext) => (
                  <label key={ext}>
                    <input
                      type="checkbox"
                      name="fileFormat"
                      value={ext}
                      checked={inputs.file_format.includes(ext)}  
                      onChange={(e) => {
                        const { checked, value } = e.target;
                        setInputs((prev) => {
                          const newFormats = checked
                            ? [...prev.file_format, value]
                            : prev.file_format.filter((fmt) => fmt !== value);
                          return { ...prev, file_format: newFormats };
                        });
                      }}
                    />
                    .{ext}
                  </label>
                ))}
              </div>

              <div className={styles.checkboxCategory}>
                <h2 className={styles.categoryHeader}>Image Extensions</h2>
                {["jpg", "png", "gif", "bmp", "svg", "webp", "ico"].map((ext) => (
                  <label key={ext}>
                    <input
                      type="checkbox"
                      name="fileFormat"
                      value={ext}
                      checked={inputs.file_format.includes(ext)} 
                      onChange={(e) => {
                        const { checked, value } = e.target;
                        setInputs((prev) => {
                          const newFormats = checked
                            ? [...prev.file_format, value]
                            : prev.file_format.filter((fmt) => fmt !== value);
                          return { ...prev, file_format: newFormats };
                        });
                      }}
                    />
                    .{ext}
                  </label>
                ))}
              </div>
            </fieldset>

            <label htmlFor="date" className={styles.label}>
              Select Due Date
            </label>
            <input
              type="datetime-local"
              name="due_date"
              id="date"
              className={styles.inputField}
              onChange={handleInputChange}
            />
            <button
              className={styles.submitButton}
              onClick={handleSubmitTeacherLoad}
            >
              {documentLoading ? "Loading..." : "Create"}
            </button>
          </div>
        </div>
      )}

      {isSpecificCourse && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <IoClose
              className={styles.modalClose}
              onClick={() => setisSpecificCourse(false)}
            />
            <h1 className={styles.header}>
              Assign Documents to Specific Course
            </h1>
            <label htmlFor="selected-courses">
              Documents to be assigned:
              <input
                id="selected-courses"
                className={styles.inputField}
                value={selectedDocs.map((doc) => doc.document_name).join(", ")} 
                readOnly
              />
            </label>
            <MultiSelect
              options={!teachingLoadsLoading && teachingLoads.map(teachingLoad => ({
                ...teachingLoad,
                displayValue: `${teachingLoad.course} - ${teachingLoad.users.lastname.toUpperCase()}, ${teachingLoad.users.firstname.toUpperCase()}`
              }))}
              selectedValues={multipleCourses}
              onSelect={setMultipleCourses}
              onRemove={setMultipleCourses}
              displayValue='displayValue'
              className={styles.multiSelect}
            />

            <button
              disabled={!multipleCourses}
              className={styles.submitButton}
              onClick={handleAssignSpecificCourse}
            >
              {isClicked
                ? createSetDocumentLoading
                  ? "Assigning..."
                  : "Assigned"
                : "Assign to Course"}
            </button>
          </div>
        </div>
      )}


    {isSpecificFaculty && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <IoClose
              className={styles.modalClose}
              onClick={() => setisSpecificFaculty(false)}
            />
            <h1 className={styles.header}>
              Assign Documents to Specific Faculty
            </h1>

            <MultiSelect
              options={!fetchFacultyMembersLoading && facultyMembers.map(prev=>({
                ...prev,
                displayValue: `${prev.firstname}, ${prev.lastname}`
              }))}
              selectedValues={multipleFaculty}
              onSelect={setMultipleFaculty}
              onRemove={setMultipleFaculty}
              displayValue='displayValue'
              className={styles.multiSelect}
            />

            <button
              disabled={!multipleFaculty}
              className={styles.submitButton}
              onClick={handleAssignSpecificFaculty}
            >
              {isClicked
                ? createSetDocumentLoading
                  ? "Assigning..."
                  : "Assigned"
                : "Assign to Faculty"}
            </button>
          </div>
        </div>
      )}

      {isEditDocument && (
           <div className={styles.modal}>
           <div className={styles.modalContent}>
             <IoClose
               className={styles.modalClose}
               onClick={() => handleExitEditingDocument(false)}
             />
             <h1 className={styles.header}>Edit Selected Document</h1>

             Document Name:
             <input
               type="text"
               name="document_name"
               onChange={handleEditInputChange}
               value={editDocumentContainer.document_name}
               placeholder="e.g., OBTLP"
               className={styles.inputField}
             />

            Document Description:
             <input
               type="text"
               name="document_description"
               onChange={handleEditInputChange}
               value={editDocumentContainer.document_description}
               placeholder="e.g., Outcome-Based Learning Plan"
               className={styles.inputField}
             />
             <fieldset className={styles.checkboxGroup}>
               <legend>Select the File Format(s)</legend>
               <label>
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      const isChecked = e.target.checked;
                      seteditDocumentContainer((prev) => ({
                        ...prev,
                        file_format: isChecked
                          ? [
                              "pdf", "docx", "xls", "ppt", "txt", "rtf", "odt", 
                              "jpg", "png", "gif", "bmp", "svg", "webp", "ico",
                            ]
                          : []
                      }));
                    }}
                  />
                  Select All
                </label>  
               <div className={styles.checkboxCategory}>
                 <h2 className={styles.categoryHeader}>Document Extensions</h2>
                 {["pdf", "docx", "xls", "ppt", "txt", "rtf", "odt"].map(
                   (ext) => (
                     <label key={ext}>
                       <input
                         type="checkbox"
                         checked={ editDocumentContainer.file_format.includes(ext) }
                         name="fileFormat"
                         value={ext}
                         onChange={(e) => {
                           const { checked, value } = e.target;
                           seteditDocumentContainer((prev) => {
                             const newFormats = checked
                               ? [...prev.file_format, value]
                               : prev.file_format.filter((fmt) => fmt !== value);
                             return { ...prev, file_format: newFormats };
                           });
                         }}
                       />
                       .{ext}
                     </label>
                   )
                 )}
               </div>
               <div className={styles.checkboxCategory}>
                 <h2 className={styles.categoryHeader}>Image Extensions</h2>
                 {["jpg", "png", "gif", "bmp", "svg", "webp", "ico"].map(
                   (ext) => (
                     <label key={ext}>
                       <input
                         type="checkbox"
                         checked={ editDocumentContainer.file_format.includes(ext) }
                         name="fileFormat"
                         value={ext}
                         onChange={(e) => {
                           const { checked, value } = e.target;
                           seteditDocumentContainer((prev) => {
                             const newFormats = checked
                               ? [...prev.file_format, value]
                               : prev.file_format.filter((fmt) => fmt !== value);
                             return { ...prev, file_format: newFormats };
                           });
                         }}
                       />
                       .{ext}
                     </label>
                   )
                 )}
               </div>
             </fieldset>
             <label htmlFor="date" className={styles.label}>
               Select Due Date
             </label>
             <input
               type="datetime-local"
               name="due_date"
               id="date"
               value={editDocumentContainer.due_date}
               className={styles.inputField}
               onChange={handleEditInputChange}
             />
             <button
               className={styles.submitButton}
               onClick={handleUpdateDocument}
             >
               {documentLoading ? "Loading..." : "Save"}
             </button>
           </div>
         </div>
      )}
      <ToastContainer/>  
    </div>
  );
};

export default SetDocuments;
