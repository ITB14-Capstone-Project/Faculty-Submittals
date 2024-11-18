import React, { useState, useEffect, useContext } from "react";
import styles from "../styles/SetDocuments.module.css";
import mayCSS from "../styles/ManageAcademicYear.module.css";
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
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; 

const SetDocuments = () => {
  const { formatDate } = useFormatDate();

  const { notify } = useToastMessage()
  
  const { id, fullname } = useContext(AuthContext) || {};
  const { createDocument, documentLoading , documentSuccess, documentError } = useCreateDocument();
  const { documents, fetchDocumentsLoading, refetchDocuments } = useFetchDocuments();
  const { visibleRecords, handleToggleRecords, showAllRecords } = useToggleRecords();
  const { teachingLoads, teachingLoadsLoading } = useFetchTeachingLoads();
  const { createSetDocument, createSetDocumentLoading } = useCreateSetDocument();

  const [isAddLoad, setAddLoad] = useState(false);
  const [isAssigned, setAssigned] = useState(false);
  const [multipleCourses, setMultipleCourses] = useState([]);
  const [inputs, setInputs] = useState({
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
  const [selectAllFaculty, setSelectAllFaculty] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputs((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleAddLoad = () => {
    setAddLoad(true);
  };

  useEffect(() => {
    if (!fetchDocumentsLoading) {
      const filtered = getFilteredData(searchTerm, documents);
      setFilteredRecords(filtered);
    }
      documentSuccess && notify('success', documentSuccess);
      documentError && notify('error', documentError)
   
  }, [searchTerm, documents, documentSuccess, documentError  ]);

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
      setAddLoad(false)
      setInputs({
        document_name: "",
        document_description: "",
        due_date: "",
        file_format: [],
      });

      setTimeout(()=>{
         refetchDocuments();
      },5000)
     
    }
  

  };
  
  
  

  const handleAssignToFaculty = async () => {
    setIsClicked(true);
    
      await Promise.all(
        selectedDocs.map(async (doc) => {
          await Promise.all(
            multipleCourses.map(async (course) => {
              const data = {
                teaching_loads_id: course.id,
                course: course.course,
                document_name: doc.document_name,
                document_description: doc.document_description,
                file_format: doc.file_format,
                due_date: doc.due_date,
                assigned_by: fullname,
                assigned_date: formattedDate,
              };

              await createSetDocument(data);
            })
          );
        })
      );

      setSelectedDocs([]);
      setSelectedIds([]);
      setMultipleCourses([]);
      setAssigned(false);

  };  

  const handleCheckboxChange = (e, id) => {
    const isChecked = e.target.checked;
    setSelectedIds((prev) =>
      isChecked ? [...prev, id] : prev.filter((selectedId) => selectedId !== id)
    );
  };

  const handleAssignButtonClick = () => {
    const selected = filteredRecords.filter((doc) =>
      selectedIds.includes(doc.id)
    );
    setSelectedDocs(selected);
    setAssigned(true);
  };

  const handleSelectAllFaculty = () => {
    if (selectAllFaculty) {
      setMultipleCourses([]);
    } else {
      setMultipleCourses(teachingLoads.map((teachingLoad) => ({
        ...teachingLoad,
        displayValue: `${teachingLoad.course} - ${teachingLoad.users.lastname.toUpperCase()}, ${teachingLoad.users.firstname.toUpperCase()}`
      })));
    }
    setSelectAllFaculty(!selectAllFaculty); 
  };

  
  if (fetchDocumentsLoading) return <UseLoading />;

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

        <button onClick={handleAddLoad}>
          <FaPlus id={styles["plus-icon"]} />
          Add New Document
        </button>
      </div>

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
            <th>ID</th>
            <th>Document Name</th>
            <th>Document Description</th>
            <th>File Format</th>
            <th>Due Date</th>
            <th>Created By</th>
            <th>Created Date</th>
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
                  <td>{teachingLoad.id}</td>
                  <td>{teachingLoad.document_name}</td>
                  <td>{teachingLoad.document_description}</td>
                  <td>{teachingLoad.file_format}</td>
                  <td>{formatDate(teachingLoad.due_date)}</td>
                  <td>{teachingLoad.created_by}</td>
                  <td>{formatDate(teachingLoad.created_date)}</td>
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
            : styles["assign-to-faculty"]
        }`}
        onClick={handleAssignButtonClick}
        disabled={selectedIds.length === 0}
      >
        Assign to Faculty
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
              onClick={() => setAddLoad(false)}
            />
            <h1 className={styles.header}>Adding New Document</h1>
            <input
              type="text"
              name="document_name"
              onChange={handleInputChange}
              placeholder="Enter the Document Name"
              className={styles.inputField}
            />
            <input
              type="text"
              name="document_description"
              onChange={handleInputChange}
              placeholder="Enter the Document Description"
              className={styles.inputField}
            />
            <fieldset className={styles.checkboxGroup}>
              <legend>Select the File Format(s)</legend>
              <div className={styles.checkboxCategory}>
                <h2 className={styles.categoryHeader}>Document Extensions</h2>
                {["pdf", "docx", "xls", "ppt", "txt", "rtf", "odt"].map(
                  (ext) => (
                    <label key={ext}>
                      <input
                        type="checkbox"
                        name="fileFormat"
                        value={ext}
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
                        name="fileFormat"
                        value={ext}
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

      {isAssigned && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <IoClose
              className={styles.modalClose}
              onClick={() => setAssigned(false)}
            />
            <h1 className={styles.header}>
              Assign Documents to Faculty Member by Course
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

            <label>
              <input type="checkbox"
              checked={selectAllFaculty}
              onChange={handleSelectAllFaculty}
              style={{ marginRight:"5px" }}
            /> Required for all Faculty 
            </label>

            <button
              className={styles.submitButton}
              onClick={handleAssignToFaculty}
            >
              {isClicked
                ? createSetDocumentLoading
                  ? "Assigning..."
                  : "Assigned"
                : "Assign"}
            </button>
          </div>
        </div>
      )}
      <ToastContainer/>  
    </div>
  );
};

export default SetDocuments;
