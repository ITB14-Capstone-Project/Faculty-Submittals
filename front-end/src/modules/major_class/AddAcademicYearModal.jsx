import React, { useState, useContext, useEffect } from 'react'
import styles from "../styles/ManageAcademicYear.module.css";
import ManageUserCSS from "../styles/ManageUser.module.css";

import { AuthContext } from './Admin_UI';
import { useToastMessage } from "../hooks/useToastMessage";
import { ToastContainer } from "react-toastify";
import { useCreateAcademicYear } from "../hooks/academic-year/useCreateAcademicYear";

 const AddAcademicYearModal = ({ isAddAcademicOpen, isAddAcademicClose }) => {
    if (!isAddAcademicOpen) return null;
        
    const { id } = useContext(AuthContext) || {} ;
    const { notify } = useToastMessage();

    const { createAcademicYear, createAcademicYearError, createAcademicYearSuccess } = useCreateAcademicYear(); 
    const [newStartYear, setNewStartYear] = useState("");
    const [newEndYear, setNewEndYear] = useState("");
    const [newSemesters, setNewSemesters] = useState([]);


    const addNewAcademicYear = async () => {

        await createAcademicYear({
            user_id: id,
            start_year: newStartYear,
            end_year: newEndYear,
            semester: newSemesters, 
        })
    };

    useEffect(()=>{
        if(createAcademicYearSuccess){

        setNewStartYear("");
        setNewEndYear("");
        setNewSemesters([])

        notify('success', createAcademicYearSuccess);


        } else if(createAcademicYearError){
        notify('error', createAcademicYearError);
        }
    },[ createAcademicYearSuccess, createAcademicYearError ])

  return (
        <div className={ManageUserCSS['modal']}  onClick={isAddAcademicClose}>
            <div className={ManageUserCSS['modalContent']} onClick={(e) => e.stopPropagation()}>
            <span
                style={{ color: 'black' }} 
                className={ManageUserCSS['close']} onClick={isAddAcademicClose}
                >&times;
            </span>

            <h2 className={styles.dropdownLabel}>Add New Academic Year</h2>
              <label 
                htmlFor="newStartYear" 
                className={styles.dropdownLabel} 
                style={{ marginTop: "30px"}}
            >
                New Start Year
              </label>
              <input
                type="number"
                id="newStartYear"
                value={newStartYear}
                onChange={(e) => setNewStartYear(e.target.value)}
                className={styles.dropdown}
                placeholder="Enter start year (e.g., 2024)"
              />

              <label htmlFor="newEndYear" className={styles.dropdownLabel}>
                New End Year
              </label>
              <input
                type="number"
                id="newEndYear"
                value={newEndYear}
                onChange={(e) => setNewEndYear(e.target.value)}
                className={styles.dropdown}
                placeholder="Enter end year (e.g., 2025)"
              />

              <button onClick={addNewAcademicYear} className={`${styles.button} ${styles.addButton}`}>
                Add 
              </button>
          </div>
          <ToastContainer />
        </div>
  )
}

export default AddAcademicYearModal